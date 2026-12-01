// Representative subparts of eight marked papers, plus the 2019–20 feedback report.
// Each marked paper has equal recurrence weight (1/8 per observation). The unmarked report has zero weight.
// Legacy items map only to transferable concepts available in the current graph.
// Each inner clause is one complete route through the mapped concepts. Alternative routes are separate clauses.
CourseHub.data("j1ac").examBlueprint = {
  paperMaxMarks: 100,
  courseId: "j1ac",
  items: [
    {
      id: "j1ac:2025-26:Q1(a)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(a)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:069ee8ad"]],
      hazardMalRules: [],
      examinerNote: "Reduce the exponent modulo 10 after checking the base is coprime to 11."
    },
    {
      id: "j1ac:2025-26:Q1(b)(i–ii)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(b)(i–ii)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:12dd84bf", "j1ac:ch5:b2f62c52"]],
      hazardMalRules: [{ id: "M-AC-COPRIME-DROP", kappa: 0.35 }],
      examinerNote: "Give numerical counterexamples and verify the hypotheses in each case."
    },
    {
      id: "j1ac:2025-26:Q1(b)(iii–iv)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(b)(iii–iv)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch4:ebdcdefb"]],
      hazardMalRules: [{ id: "M-AC-MERSENNE-CONV", kappa: 0.3 }],
      examinerNote: "Factor 2047 for the failed converse. In the other direction show that both factors exceed one."
    },
    {
      id: "j1ac:2025-26:Q1(c)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(c)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:02cf69b1"]],
      hazardMalRules: [],
      examinerNote: "Identify the last nonzero remainder in the Euclidean algorithm."
    },
    {
      id: "j1ac:2025-26:Q1(d)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(d)",
      marks: 8, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:f36ebc72", "j1ac:ch6:c3550705"], ["j1ac:ch2:7b20bdcd", "j1ac:ch5:f36ebc72"]],
      hazardMalRules: [{ id: "M-AC-INSUFF-FACTORS-3-4", kappa: 0.35 }],
      examinerNote: "Account for 3 and all three factors of 2. An induction can instead use the difference of successive products."
    },
    {
      id: "j1ac:2025-26:Q2(a)", parentPaperYear: "2025-26",
      parentQNum: "Question 2 (a)–(e)", subPart: "Q2(a)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:2390252b"]],
      hazardMalRules: [],
      examinerNote: "Use the cycle of powers of 7 modulo 10."
    },
    {
      id: "j1ac:2025-26:Q2(d)", parentPaperYear: "2025-26",
      parentQNum: "Question 2 (a)–(e)", subPart: "Q2(d)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:74e1edd3"]],
      hazardMalRules: [],
      examinerNote: "Name CRT, show the substitutions and give the full residue class modulo 60."
    },
    {
      id: "j1ac:2025-26:Q3(c)", parentPaperYear: "2025-26",
      parentQNum: "Question 3 (a)–(d)", subPart: "Q3(c)",
      marks: 7, recurrenceWeight: 1 / 8, syllabusScope: "legacy",
      conceptClauses: [["j1ac:ch1:c5ed55b1", "j1ac:ch1:8540d964"]],
      hazardMalRules: [],
      examinerNote: "Use unique reduced fractions for the injection and establish infinitude separately."
    },
    {
      id: "j1ac:2025-26:Q4(e)", parentPaperYear: "2025-26",
      parentQNum: "Question 4 (a)–(e)", subPart: "Q4(e)",
      marks: 15, recurrenceWeight: 1 / 8, syllabusScope: "legacy",
      conceptClauses: [["j1ac:ch1:f489a641", "j1ac:ch1:8540d964"]],
      hazardMalRules: [],
      examinerNote: "Count disjoint vertex classes. Swapping equal-sized classes counts each copy twice."
    },
    {
      id: "j1ac:2024-25:Q1(a)", parentPaperYear: "2024-25",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(a)",
      marks: 8, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:02cf69b1", "j1ac:ch5:f36ebc72"]],
      hazardMalRules: [],
      examinerNote: "State the integer coefficient condition and show the remainder loop and its stopping test."
    },
    {
      id: "j1ac:2024-25:Q1(b–c)", parentPaperYear: "2024-25",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(b–c)",
      marks: 12, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:02cf69b1"]],
      hazardMalRules: [],
      examinerNote: "Back-substitute to express the last nonzero remainder using 671 and 314."
    },
    {
      id: "j1ac:2024-25:Q1(d)", parentPaperYear: "2024-25",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(d)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch4:a24d11d1", "j1ac:ch5:f36ebc72"]],
      hazardMalRules: [],
      examinerNote: "Check all three residues modulo 3 and verify the surviving triple 3, 5, 7."
    },
    {
      id: "j1ac:2024-25:Q2(b)", parentPaperYear: "2024-25",
      parentQNum: "Question 2 (a)–(d)", subPart: "Q2(b)",
      marks: 12, recurrenceWeight: 1 / 8, syllabusScope: "optional",
      conceptClauses: [["j1ac:ch6:c725a5f8", "j1ac:ch6:bff95acc"]],
      hazardMalRules: [],
      examinerNote: "Find the private exponent modulo 1120 and apply it to each ciphertext block modulo 1189."
    },
    {
      id: "j1ac:2023-24:Q1(b)", parentPaperYear: "2023-24",
      parentQNum: "Section A · Question 1 (a)–(f)", subPart: "Q1(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:bff95acc"]],
      hazardMalRules: [],
      examinerNote: "Check every listed representative of the solution class modulo 26."
    },
    {
      id: "j1ac:2023-24:Q1(c)", parentPaperYear: "2023-24",
      parentQNum: "Section A · Question 1 (a)–(f)", subPart: "Q1(c)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:b2f62c52"]],
      hazardMalRules: [],
      examinerNote: "Count repeated prime factors in 10!, including the extra powers in 4, 8 and 9."
    },
    {
      id: "j1ac:2023-24:Q3(a)", parentPaperYear: "2023-24",
      parentQNum: "Section B · Question 3 (a)–(d)", subPart: "Q3(a)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch4:ebdcdefb"]],
      hazardMalRules: [{ id: "M-AC-MERSENNE-CONV", kappa: 0.3 }],
      examinerNote: "Start with a composite exponent and exhibit a nontrivial factorization."
    },
    {
      id: "j1ac:2023-24:Q3(b)", parentPaperYear: "2023-24",
      parentQNum: "Section B · Question 3 (a)–(d)", subPart: "Q3(b)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:069ee8ad", "j1ac:ch6:c3550705"]],
      hazardMalRules: [],
      examinerNote: "Establish divisibility by 2, 3 and 7 before combining the coprime factors."
    },
    {
      id: "j1ac:2022-23:Q1(a)", parentPaperYear: "2022-23",
      parentQNum: "Section A · Question 1 (a)–(e)", subPart: "Q1(a)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:02cf69b1", "j1ac:ch6:c3550705"], ["j1ac:ch5:b2f62c52", "j1ac:ch5:12dd84bf"]],
      hazardMalRules: [],
      examinerNote: "Multiply two Bézout identities, or rule out a common prime divisor of ab and c."
    },
    {
      id: "j1ac:2022-23:Q1(b)", parentPaperYear: "2022-23",
      parentQNum: "Section A · Question 1 (a)–(e)", subPart: "Q1(b)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:757c0db4", "j1ac:ch6:bff95acc", "j1ac:ch6:74e1edd3"]],
      hazardMalRules: [{ id: "M-AC-MOD-DIV", kappa: 0.45 }],
      examinerNote: "Reduce the modulus along with the first congruence and give all solutions modulo 42."
    },
    {
      id: "j1ac:2022-23:Q3(b)", parentPaperYear: "2022-23",
      parentQNum: "Section B · Question 3 (a)–(d)", subPart: "Q3(b)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:069ee8ad", "j1ac:ch5:b2f62c52"]],
      hazardMalRules: [],
      examinerNote: "Exclude multiples of 29 before reducing the exponent. Keep both square roots."
    },
    {
      id: "j1ac:2022-23:Q3(d)", parentPaperYear: "2022-23",
      parentQNum: "Section B · Question 3 (a)–(d)", subPart: "Q3(d)",
      marks: 8, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:2390252b", "j1ac:ch5:f36ebc72"]],
      hazardMalRules: [],
      examinerNote: "For necessity, divide the exponent by 8 and check which remainder gives −2 modulo 17."
    },
    {
      id: "j1ac:2021-22:Q1(b)", parentPaperYear: "2021-22",
      parentQNum: "Section A · Question 1 (a)–(e)", subPart: "Q1(b)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:02cf69b1"]],
      hazardMalRules: [],
      examinerNote: "Check the signs of the back-substituted coefficients against 945x + 856y = 1."
    },
    {
      id: "j1ac:2021-22:Q1(c)", parentPaperYear: "2021-22",
      parentQNum: "Section A · Question 1 (a)–(e)", subPart: "Q1(c)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch2:7b20bdcd", "j1ac:ch6:0469c134"]],
      hazardMalRules: [],
      examinerNote: "Compute the multiplier modulo 100 and carry it through the inductive step."
    },
    {
      id: "j1ac:2021-22:Q2(d)", parentPaperYear: "2021-22",
      parentQNum: "Section A · Question 2 (a)–(d)", subPart: "Q2(d)",
      marks: 8, recurrenceWeight: 1 / 8, syllabusScope: "legacy",
      conceptClauses: [["j1ac:ch1:c5ed55b1"]],
      hazardMalRules: [{ id: "M-AC-QUANT-DIST", kappa: 0.3 }],
      examinerNote: "Test transitivity on (u,v,u). The edgeless graph satisfies it vacuously."
    },
    {
      id: "j1ac:2021-22:Q3(a)", parentPaperYear: "2021-22",
      parentQNum: "Section B · Question 3 (a)–(e)", subPart: "Q3(a)",
      marks: 7, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:069ee8ad", "j1ac:ch6:757c0db4"]],
      hazardMalRules: [],
      examinerNote: "Prove multiplication permutes nonzero residues and justify cancelling the factorial."
    },
    {
      id: "j1ac:2020-21:Q1(b)", parentPaperYear: "2020-21",
      parentQNum: "Question 1 (a)–(f)", subPart: "Q1(b)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:b2f62c52"]],
      hazardMalRules: [],
      examinerNote: "Apply prime divisibility to the factorial identity and exclude each denominator factor."
    },
    {
      id: "j1ac:2020-21:Q1(f)", parentPaperYear: "2020-21",
      parentQNum: "Question 1 (a)–(f)", subPart: "Q1(f)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:757c0db4"]],
      hazardMalRules: [{ id: "M-AC-MOD-DIV", kappa: 0.45 }],
      examinerNote: "Use the preceding binomial congruence and justify cancelling 2 modulo 361."
    },
    {
      id: "j1ac:2019-20:Report Q6", parentPaperYear: "2019-20",
      parentQNum: "2019–20 Official Examiner Report (Q1–Q17)", subPart: "Report Q6",
      marks: 0, recurrenceWeight: 0, syllabusScope: "core",
      conceptClauses: [["j1ac:ch1:c5ed55b1", "j1ac:ch1:f489a641"]],
      hazardMalRules: [],
      examinerNote: "Feedback flags interchanging Cartesian product with set difference. The report gives no mark allocation."
    },
    {
      id: "j1ac:2018-19:Q1(a)", parentPaperYear: "2018-19",
      parentQNum: "Section A · Questions 1–3", subPart: "Q1(a)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:757c0db4", "j1ac:ch6:74e1edd3"]],
      hazardMalRules: [{ id: "M-AC-MOD-DIV", kappa: 0.45 }],
      examinerNote: "Reduce to moduli 22 and 15, then use CRT to justify the complete class modulo 330."
    },
    {
      id: "j1ac:2018-19:Q3(a–b)", parentPaperYear: "2018-19",
      parentQNum: "Section A · Questions 1–3", subPart: "Q3(a–b)",
      marks: 9, recurrenceWeight: 1 / 8, syllabusScope: "optional",
      conceptClauses: [["j1ac:ch6:c725a5f8"]],
      hazardMalRules: [],
      examinerNote: "Invert the public exponent modulo 92. Encrypt the message with the public exponent modulo 141."
    },
    {
      id: "j1ac:2018-19:Q6(c–e)", parentPaperYear: "2018-19",
      parentQNum: "Section A · Questions 4–5 & Section B · Question 6", subPart: "Q6(c–e)",
      marks: 10, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:069ee8ad", "j1ac:ch4:cd3260de"]],
      hazardMalRules: [],
      examinerNote: "Show the prime factor exceeds n, then use its residue modulo 4 to contradict a largest such prime."
    },
    {
      id: "j1ac:2017-18:Q2(c)", parentPaperYear: "2017-18",
      parentQNum: "Section A · Questions 1–5", subPart: "Q2(c)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch6:2390252b"]],
      hazardMalRules: [],
      examinerNote: "Verify that 6 is the first positive exponent giving residue 1 modulo 14."
    },
    {
      id: "j1ac:2017-18:Q5(b)(iii)", parentPaperYear: "2017-18",
      parentQNum: "Section A · Questions 1–5", subPart: "Q5(b)(iii)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch1:c5ed55b1", "j1ac:ch1:f489a641"]],
      hazardMalRules: [],
      examinerNote: "Subtract the cardinality of the intersection of the two products."
    },
    {
      id: "j1ac:2017-18:Q6(b)", parentPaperYear: "2017-18",
      parentQNum: "Section B · Questions 6–9", subPart: "Q6(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch5:f36ebc72", "j1ac:ch5:12dd84bf"]],
      hazardMalRules: [{ id: "M-AC-BEZOUT-CONV", kappa: 0.4 }],
      examinerNote: "Show both pairs have the same common divisors."
    },
    {
      id: "j1ac:2017-18:Q6(d)", parentPaperYear: "2017-18",
      parentQNum: "Section B · Questions 6–9", subPart: "Q6(d)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["j1ac:ch2:7b20bdcd", "j1ac:ch5:02cf69b1"], ["j1ac:ch2:7b20bdcd", "j1ac:ch5:f36ebc72"]],
      hazardMalRules: [],
      examinerNote: "Use the preceding recurrence to preserve the hcf, or update the two integer witnesses explicitly."
    }
  ]
};
