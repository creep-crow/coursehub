"""HTTP integration tests for Tier-1 native verification."""
import http.client
import importlib.util
import json
from pathlib import Path
import shutil
import tempfile
import threading
import unittest
from unittest import mock

spec = importlib.util.spec_from_file_location("harness_server", Path(__file__).with_name("harness_server.py"))
bridge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bridge)


class Tier1Tests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        data = tempfile.TemporaryDirectory()
        cls.addClassCleanup(data.cleanup)
        cls.server = bridge.HarnessServer(("127.0.0.1", 0), data_dir=data.name, enable_run=True)
        cls.addClassCleanup(cls.server.server_close)
        thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        thread.start()
        cls.addClassCleanup(thread.join)
        cls.addClassCleanup(cls.server.shutdown)

    def post(self, payload, headers=None):
        port = self.server.server_port
        request_headers = {"Origin": f"http://127.0.0.1:{port}", "X-LH-Token": self.server.token,
                           "Content-Type": "application/json", **(headers or {})}
        conn = http.client.HTTPConnection("127.0.0.1", port, timeout=15)
        try:
            conn.request("POST", "/api/verify/tier1", json.dumps(payload), request_headers)
            response = conn.getresponse()
            return response.status, json.loads(response.read())
        finally:
            conn.close()

    def verify(self, **payload):
        status, data = self.post(payload)
        self.assertEqual(status, 200, data)
        self.assertTrue(data["ok"], data)
        return data

    def require_sympy(self):
        if not self.server.toolchains["sympy"]:
            self.skipTest("SymPy unavailable in the selected interpreter")

    def test_live_equivalence(self):
        self.require_sympy()
        for a, b in (("sin(x)^2+cos(x)^2", "1"), ("(x+y)^2", "x^2+2*x*y+y^2"),
                     ("sqrt(x^2) + 0.1", "x + 1/10")):
            with self.subTest(a=a):
                result = self.verify(mode="sympy_equiv", exprA=a, exprB=b, variables=["x", "y"],
                                     assumptions={"x": {"positive": True}})
                self.assertTrue(result["equivalent"])
                self.assertEqual(result["simplifiedDiff"], "0")
        different = self.verify(mode="sympy_equiv", exprA="sin(x)", exprB="x")
        self.assertFalse(different["equivalent"])

    def test_live_domain(self):
        self.require_sympy()
        result = self.verify(mode="sympy_domain", exprA="(x^2-1)/(x-1)", exprB="x+1", probePoint="1")
        self.assertFalse(result["domainsEqual"])
        self.assertNotEqual(result["domainA"], result["domainB"])
        self.assertTrue(result["singularityAtProbe"])
        self.assertIn("M-MFC-CANCEL-DOM", result["matchedMalRules"])
        same = self.verify(mode="sympy_domain", exprA="1/x", exprB="2/x", probePoint="-1")
        self.assertTrue(same["domainsEqual"])
        self.assertFalse(same["singularityAtProbe"])
        self.assertEqual(same["matchedMalRules"], [])

    def test_live_calculus(self):
        self.require_sympy()
        for op, expr, expected, value in (("limit", "(n+sin(n))/n", "1", "1"),
                                          ("series_converges", "1/n", "False", False),
                                          ("series_converges", "1/n^2", "True", True),
                                          ("derivative", "n^3", "3*n^2", "3*n**2")):
            with self.subTest(op=op, expr=expr):
                result = self.verify(mode="sympy_limit_series", op=op, expr=expr, point="oo", expected=expected)
                self.assertEqual(result["result"], value)
                self.assertTrue(result["matchesExpected"])

    def test_reject_python_syntax_and_undeclared_names(self):
        self.require_sympy()
        for source in ("__import__('os')", "x.real", "undeclared(x)", "(2^1000)^1000"):
            with self.subTest(source=source):
                status, err = self.post({"mode": "sympy_equiv", "exprA": source, "exprB": "0"})
                self.assertEqual(status, 400, err)
                self.assertEqual(err["error"]["code"], "BAD_REQUEST")

    def test_symbolic_worker_deadline(self):
        self.require_sympy()
        payload = {"mode": "sympy_equiv", "exprA": "x", "exprB": "x"}
        status, err = self.post(dict(payload, timeout=11))
        self.assertEqual((status, err["error"]["code"]), (400, "BAD_REQUEST"))
        status, result = self.post(dict(payload, timeout=0.001))
        self.assertEqual(status, 200)
        self.assertFalse(result["ok"])
        self.assertTrue(result["timedOut"])

    def test_live_c_warning_and_case_results(self):
        if not self.server.toolchains["c"]:
            self.skipTest("C compiler unavailable")
        code = '''#include <stdio.h>
int main(void) {
    long long input;
    if (scanf("%lld", &input) != 1) return 1;
    int narrowed = input;
    printf("%d\\n", narrowed);
    return 0;
}
'''
        cases = [{"stdin": "12", "expectedStdout": "12\n"}, {"stdin": "-3", "expectedStdout": "0\n"},
                 {"stdin": "7", "expectedStdout": "7\n"}]
        result = self.verify(mode="c_diff_test", code=code, testCases=cases)
        self.assertTrue(result["compiled"])
        self.assertIn("warning", result["compileStderr"])
        flags = [w["flag"] for w in result["compileWarnings"] if w["severity"] == "warning"]
        if self.server.toolchains["gcc"]:
            self.assertIn("-Wconversion", flags)
        else:
            self.assertTrue(flags)
        self.assertFalse(result["allPassed"])
        self.assertEqual((result["passedCount"], result["totalCount"]), (2, 3))
        self.assertEqual([r["passed"] for r in result["results"]], [True, False, True])
        for i, row in enumerate(result["results"]):
            self.assertEqual(row["index"], i)
            self.assertEqual(row["exitCode"], 0)
            self.assertFalse(row["timedOut"])
            self.assertEqual(row["stdout"].splitlines(), [cases[i]["stdin"]])
            self.assertEqual(row["expectedStdout"], cases[i]["expectedStdout"])
            self.assertEqual(row["stderr"], "")

    def test_c_compile_failure_and_case_timeout(self):
        if not self.server.toolchains["c"]:
            self.skipTest("C compiler unavailable")
        cases = [{"stdin": "1", "expectedStdout": ""}, {"stdin": "2", "expectedStdout": ""}]
        status, failed = self.post({"mode": "c_diff_test", "code": "int main( ;", "testCases": cases})
        self.assertEqual(status, 200)
        self.assertFalse(failed["compiled"])
        self.assertTrue(failed["compileWarnings"])
        self.assertEqual(failed["results"], [])
        result = self.verify(mode="c_diff_test", code="#include <stdio.h>\nint main(void){if(getchar()=='1') for(;;){} return 0;}",
                             timeout=0.5, testCases=cases)
        self.assertTrue(result["results"][0]["timedOut"])
        self.assertTrue(result["results"][1]["passed"])

    def test_fallback_without_starting_worker(self):
        with mock.patch.object(bridge, "detect_toolchains", return_value={"sympy": False}), \
             mock.patch.object(shutil, "which", return_value=None), \
             mock.patch.object(bridge, "_run_subprocess_bounded") as run:
            for mode in ("sympy_domain", "sympy_equiv", "sympy_limit_series", "c_diff_test"):
                status, data = self.post({"mode": mode})
                self.assertEqual(status, 200)
                reason = "c_compiler_unavailable" if mode == "c_diff_test" else "sympy_unavailable"
                self.assertEqual(data, {"ok": False, "fallbackTier0": True, "reason": reason})
            run.assert_not_called()

    def test_sandbox_and_request_security(self):
        for headers in ({"Host": "example.invalid"}, {"Origin": "null"}, {"X-LH-Token": "stale"},
                        {"Sec-Fetch-Site": "cross-site"}):
            status, err = self.post({}, headers)
            self.assertEqual((status, err["error"]["code"]), (403, "FORBIDDEN"))
        with mock.patch.object(self.server, "sandbox_enabled", False):
            status, err = self.post({})
            self.assertEqual((status, err["error"]["code"]), (403, "SANDBOX_DISABLED"))
        status, err = self.post({}, {"Content-Length": str(bridge.MAX_REQUEST + 1)})
        self.assertEqual((status, err["error"]["code"]), (413, "PAYLOAD_TOO_LARGE"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
