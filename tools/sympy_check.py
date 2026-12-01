"""One JSON request per process. The harness enforces the worker's wall-clock deadline."""
import ast
from fractions import Fraction
import json
import keyword
import re
import sys

import sympy as sp
from sympy.calculus.util import continuous_domain
from sympy.parsing.sympy_parser import auto_number, parse_expr, rationalize


FUNCTIONS = {f.__name__: f for f in (sp.sin, sp.cos, sp.tan, sp.asin, sp.acos, sp.atan,
                                      sp.sinh, sp.cosh, sp.tanh, sp.exp, sp.log, sp.sqrt, sp.Abs)}
FUNCTIONS.update(ln=sp.log, abs=sp.Abs)
CONSTANTS = {"pi": sp.pi, "E": sp.E, "oo": sp.oo}
# evaluate=False uses these constructors to preserve the original arithmetic tree.
GLOBALS = {"__builtins__": {}, "Add": sp.Add, "Mul": sp.Mul, "Pow": sp.Pow,
           "Integer": sp.Integer, "Rational": sp.Rational}
ASSUMPTIONS = {"real", "integer", "positive", "negative", "nonnegative", "nonpositive", "nonzero", "finite"}


def make_symbols(names, assumptions):
    if not isinstance(names, list) or len(names) > 16 or not isinstance(assumptions, dict):
        raise ValueError("Invalid variables or assumptions")
    symbols = {}
    for name in names:
        if (not isinstance(name, str) or not re.fullmatch(r"[A-Za-z][A-Za-z0-9]{0,31}", name)
                or keyword.iskeyword(name) or name in FUNCTIONS or name in CONSTANTS or name in GLOBALS
                or name in symbols):
            raise ValueError("Invalid or duplicate variable name")
        symbols[name] = None
    # Accept per-variable assumptions, or common flags applying to all variables.
    common = all(type(value) is bool for value in assumptions.values())
    if not common and assumptions.keys() - symbols.keys():
        raise ValueError("Assumptions reference an undeclared variable")
    for name in symbols:
        flags = assumptions if common else assumptions.get(name, {})
        if (not isinstance(flags, dict) or flags.keys() - ASSUMPTIONS
                or any(type(value) is not bool for value in flags.values())):
            raise ValueError("Invalid symbol assumptions")
        symbols[name] = sp.Symbol(name, **flags)
    return symbols


def expression(text, symbols):
    if not isinstance(text, str) or len(text) > 1024 or not re.fullmatch(r"[A-Za-z0-9 .+*/()^,\t-]+", text):
        raise ValueError("Invalid math expression")
    source = text.strip().replace("^", "**")
    tree = ast.parse(source, mode="eval").body
    if sum(1 for _ in ast.walk(tree)) > 160:
        raise ValueError("Expression is too complex")

    def validate(node, power_cost=1):
        if isinstance(node, ast.Name) and (node.id in symbols or node.id in CONSTANTS):
            return
        if isinstance(node, ast.Constant) and type(node.value) in (int, float):
            literal = ast.get_source_segment(source, node)
            if re.fullmatch(r"(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]{1,2})?", literal) and len(literal) <= 32:
                return
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, (ast.UAdd, ast.USub)):
            return validate(node.operand, power_cost)
        if isinstance(node, ast.BinOp) and isinstance(node.op, (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.Pow)):
            validate(node.right, power_cost)
            if isinstance(node.op, ast.Pow):
                # Limit compound exponents and repeated powering of the same base before
                # SymPy can materialize large integers. Include reciprocal decimal factors.
                for child in ast.walk(node.right):
                    if isinstance(child, (ast.Pow, ast.Call)):
                        raise ValueError("Exponent is too complex")
                    if isinstance(child, ast.Constant):
                        number = Fraction(ast.get_source_segment(source, child))
                        power_cost *= max(2, abs(number.numerator), number.denominator)
                    elif isinstance(child, ast.Name):
                        power_cost *= 2
                    if power_cost > 4096:
                        raise ValueError("Exponent is too large")
            return validate(node.left, power_cost)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in FUNCTIONS:
            if len(node.args) == 1 and not node.keywords:
                return validate(node.args[0], power_cost)
        raise ValueError("Only declared symbols, numbers and supported math operations are allowed")

    validate(tree)
    return parse_expr(source, local_dict={**CONSTANTS, **FUNCTIONS, **symbols}, global_dict=GLOBALS,
                      transformations=(auto_number, rationalize), evaluate=False)


def equivalence(a, b, symbols):
    diff = sp.simplify(a - b)
    result = {"ok": True, "simplifiedDiff": str(diff), "equivalent": diff == 0}
    if diff == 0 or diff.is_zero is False:
        return dict(result, detail="Exact symbolic comparison")
    if diff.has(sp.Function):
        for start in (1, 3, 7):
            values = {}
            for i, symbol in enumerate(symbols.values()):
                value = sp.Integer(start + i)
                if symbol.is_nonpositive:
                    value = -value
                if any(getattr(value, 'is_' + flag) != want for flag, want in symbol.assumptions0.items()
                       if flag in ASSUMPTIONS):
                    break
                values[symbol] = value
            else:
                sample = diff.subs(values).evalf(40)
                if sample.is_finite and abs(sample) > sp.Rational(1, 10**25):
                    return dict(result, detail=f"Numerical counterexample at {values}")
        return dict(result, ok=False, equivalent=None, detail="Numerical samples did not settle equivalence")
    return dict(result, detail="Difference did not simplify to zero")


def verify(req):
    mode = req.get("mode")
    if mode == "sympy_equiv":
        symbols = make_symbols(req.get("variables", ["x"]), req.get("assumptions", {}))
        return equivalence(expression(req.get("exprA"), symbols), expression(req.get("exprB"), symbols), symbols)

    name = req.get("variable", "x" if mode == "sympy_domain" else "n")
    symbols = make_symbols([name], {"real": True})
    var = symbols[name]
    if mode == "sympy_domain":
        a, b = (expression(req.get(key), symbols) for key in ("exprA", "exprB"))
        da, db = (continuous_domain(expr, var, sp.S.Reals) for expr in (a, b))
        probe = expression(req.get("probePoint", "1"), {}).doit()
        if probe.is_real is not True:
            raise ValueError("probePoint must be a real constant")
        equal = da == db or da.symmetric_difference(db).is_empty
        if equal is None:
            raise NotImplementedError("Could not determine domain equality")
        cancelled = not equal and sp.simplify(a - b) == 0
        return {"ok": True, "domainsEqual": bool(equal), "domainA": str(da), "domainB": str(db),
                "singularityAtProbe": probe not in da or probe not in db,
                "matchedMalRules": ["M-MFC-CANCEL-DOM"] if cancelled else []}

    if mode != "sympy_limit_series":
        raise ValueError("Unsupported verification mode")
    expr = expression(req.get("expr"), symbols)
    op = req.get("op")
    expected = req.get("expected")
    if op == "series_converges":
        converges = sp.Sum(expr, (var, 1, sp.oo)).is_convergent()
        if converges not in (sp.true, sp.false):
            raise NotImplementedError("Could not determine convergence")
        result = bool(converges)
        matches = None
        if expected is not None:
            if str(expected).lower() not in ("true", "false"):
                raise ValueError("Expected convergence must be true or false")
            matches = result == (str(expected).lower() == "true")
    else:
        if op == "limit":
            value = sp.limit(expr, var, expression(req.get("point", "oo"), {}).doit())
        elif op == "derivative":
            value = sp.diff(expr, var)
        else:
            raise ValueError("Unsupported calculus operation")
        if value.has(sp.Limit, sp.Derivative):
            raise NotImplementedError("Could not evaluate operation")
        result = str(value)
        matches = None
        if expected is not None:
            target = expression(expected, symbols).doit()
            matches = value == target or sp.simplify(value - target) == 0
    return {"ok": True, "result": result, "matchesExpected": matches}


if __name__ == "__main__":
    try:
        payload = sys.stdin.buffer.read(65537)
        if len(payload) > 65536:
            raise ValueError("Worker input exceeds 64 KiB")
        request = json.loads(payload)
        if not isinstance(request, dict):
            raise ValueError("Request must be an object")
        response = verify(request)
    except (ValueError, SyntaxError, TypeError, RecursionError) as exc:
        response = {"ok": False, "reason": "invalid_input", "detail": str(exc)[:240]}
    except Exception as exc:
        response = {"ok": False, "reason": "verification_failed", "detail": str(exc)[:240]}
    print(json.dumps(response, allow_nan=False))
