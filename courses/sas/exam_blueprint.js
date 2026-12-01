// Representative subparts of three 50-mark papers (90 minutes). Each paper has weight 1/3 per observation.
// Seminar 1 uses the four chapter exercise IDs. These ungraded proof audits carry zero exam weight.
// Each inner clause is one complete route through the mapped concepts. Alternative routes are separate clauses.
CourseHub.data("sas").examBlueprint = {
  paperMaxMarks: 50,
  courseId: "sas",
  items: [
    {
      id: "sas:2025-26:Q1(a)", parentPaperYear: "2025-26",
      parentQNum: "Q1(a)", subPart: "Q1(a)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:276029ac"]],
      hazardMalRules: [{ id: "M-MFC-QUANT-FLIP", kappa: 0.4 }],
      examinerNote: "Choose N after ε and require the bound for every n at or beyond N."
    },
    {
      id: "sas:2025-26:Q1(b)", parentPaperYear: "2025-26",
      parentQNum: "Q1(b)", subPart: "Q1(b)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:eda3d01b"], ["sas:ch2:b9d9f879", "sas:ch2:181c5090"]],
      hazardMalRules: [],
      examinerNote: "Divide by the leading power, or cancel the common factor and bound the result by 1/n."
    },
    {
      id: "sas:2025-26:Q1(c)", parentPaperYear: "2025-26",
      parentQNum: "Q1(c)", subPart: "Q1(c)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:1690e548", "sas:ch2:eda3d01b"]],
      hazardMalRules: [],
      examinerNote: "Rewrite the base using the reciprocal of 1+1/m and keep the residual exponent."
    },
    {
      id: "sas:2025-26:Q1(d)", parentPaperYear: "2025-26",
      parentQNum: "Q1(d)", subPart: "Q1(d)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:7b792c01", "sas:ch3:d43267b5"]],
      hazardMalRules: [],
      examinerNote: "Use the even and odd subsequences to identify both extended limits."
    },
    {
      id: "sas:2025-26:Q1(e)", parentPaperYear: "2025-26",
      parentQNum: "Q1(e)", subPart: "Q1(e)",
      marks: 5, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:4e4ac7bf"], ["sas:ch2:b9d9f879", "sas:ch4:391ae982"]],
      hazardMalRules: [],
      examinerNote: "Check the denominator hypotheses for Stolz, or sum bounds using consecutive square-root differences."
    },
    {
      id: "sas:2025-26:Q1(f)", parentPaperYear: "2025-26",
      parentQNum: "Q1(f)", subPart: "Q1(f)",
      marks: 7, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:05edb3c2", "sas:ch3:6d4f0197", "sas:ch2:a2fa3112"]],
      hazardMalRules: [],
      examinerNote: "Prove monotonicity and existence before finding the limit. The strict inequality becomes weak in the limit."
    },
    {
      id: "sas:2025-26:Q2(a)", parentPaperYear: "2025-26",
      parentQNum: "Q2(a)", subPart: "Q2(a)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:391ae982"]],
      hazardMalRules: [{ id: "M-CONV-N0-BLEED", kappa: 0.2 }],
      examinerNote: "The explicit lower index is zero. Include the first term 1 in the geometric sum."
    },
    {
      id: "sas:2025-26:Q2(b)", parentPaperYear: "2025-26",
      parentQNum: "Q2(b)", subPart: "Q2(b)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:09427212", "sas:ch3:d43267b5"]],
      hazardMalRules: [],
      examinerNote: "Exhibit a subsequence of terms staying away from zero. Unequal subseries sums do not establish divergence."
    },
    {
      id: "sas:2025-26:Q2(c)", parentPaperYear: "2025-26",
      parentQNum: "Q2(c)", subPart: "Q2(c)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch5:e2a7505f", "sas:ch4:391ae982"], ["sas:ch5:74958d29"]],
      hazardMalRules: [],
      examinerNote: "Condensation gives a harmonic series. Alternatively integrate 1/(x ln x) from 2 to a variable upper limit."
    },
    {
      id: "sas:2025-26:Q2(d)", parentPaperYear: "2025-26",
      parentQNum: "Q2(d)", subPart: "Q2(d)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch5:f9d190f2", "sas:ch4:ee39b905", "sas:ch4:0f44f791"]],
      hazardMalRules: [{ id: "M-SAS-NULL-CONVERSE", kappa: 0.35 }],
      examinerNote: "Test the alternating series and compare its absolute terms with a harmonic tail."
    },
    {
      id: "sas:2025-26:Q2(e)", parentPaperYear: "2025-26",
      parentQNum: "Q2(e)", subPart: "Q2(e)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch5:0731e833"], ["sas:ch4:ee39b905", "sas:ch4:391ae982"]],
      hazardMalRules: [],
      examinerNote: "The nth root is 6/n. A geometric majorant also works once n reaches 12."
    },
    {
      id: "sas:2025-26:Q2(f)", parentPaperYear: "2025-26",
      parentQNum: "Q2(f)", subPart: "Q2(f)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch6:2f33bb32", "sas:ch6:792d5dac", "sas:ch4:45f8e5d5", "sas:ch5:f9d190f2"]],
      hazardMalRules: [{ id: "M-SAS-ENDPOINTS", kappa: 0.35 }],
      examinerNote: "At −1 check the alternating test. At +1 the p-series has exponent 1/2."
    },
    {
      id: "sas:2025-26:Q2(g)", parentPaperYear: "2025-26",
      parentQNum: "Q2(g)", subPart: "Q2(g)",
      marks: 5, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:e8352edd", "sas:ch2:eda3d01b"]],
      hazardMalRules: [],
      examinerNote: "Keep the boundary term N a_(N+1) in the finite sum and justify its limit using N/(N+1)."
    },
    {
      id: "sas:2024-25:Q1(b)", parentPaperYear: "2024-25",
      parentQNum: "Q1(b)", subPart: "Q1(b)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch1:986c6e84", "sas:ch2:276029ac"]],
      hazardMalRules: [],
      examinerNote: "Derive the reverse triangle inequality in both directions and reuse the cutoff for the original sequence."
    },
    {
      id: "sas:2024-25:Q1(d)", parentPaperYear: "2024-25",
      parentQNum: "Q1(d)", subPart: "Q1(d)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:b9d9f879", "sas:ch2:51e3ea67"]],
      hazardMalRules: [],
      examinerNote: "Bound the sine quotient above and below by geometric null sequences."
    },
    {
      id: "sas:2024-25:Q1(e)", parentPaperYear: "2024-25",
      parentQNum: "Q1(e)", subPart: "Q1(e)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:a3de2e6e", "sas:ch1:986c6e84", "sas:ch4:391ae982"]],
      hazardMalRules: [{ id: "M-SAS-ADJ-CAUCHY", kappa: 0.4 }],
      examinerNote: "Bound the full geometric tail uniformly for every pair of sufficiently large indices."
    },
    {
      id: "sas:2024-25:Q1(f)", parentPaperYear: "2024-25",
      parentQNum: "Q1(f)", subPart: "Q1(f)",
      marks: 6, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:6d4f0197", "sas:ch2:eda3d01b"]],
      hazardMalRules: [],
      examinerNote: "Establish the upper bound and monotonicity before solving the fixed-point equation."
    },
    {
      id: "sas:2024-25:Q1(g)", parentPaperYear: "2024-25",
      parentQNum: "Q1(g)", subPart: "Q1(g)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:987baba1", "sas:ch3:1690e548"]],
      hazardMalRules: [],
      examinerNote: "Apply the root–ratio lemma to nⁿ/n! and recognize the defining limit of e."
    },
    {
      id: "sas:2024-25:Q2(a)", parentPaperYear: "2024-25",
      parentQNum: "Q2(a)", subPart: "Q2(a)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:09427212"]],
      hazardMalRules: [{ id: "M-SAS-NULL-CONVERSE", kappa: 0.35 }],
      examinerNote: "Define convergence using a finite limit of the partial sums."
    },
    {
      id: "sas:2024-25:Q2(c)", parentPaperYear: "2024-25",
      parentQNum: "Q2(c)", subPart: "Q2(c)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:391ae982", "sas:ch4:09427212"]],
      hazardMalRules: [],
      examinerNote: "Telescope the finite sum, retain its two boundary terms and take the limit."
    },
    {
      id: "sas:2024-25:Q2(e)", parentPaperYear: "2024-25",
      parentQNum: "Q2(e)", subPart: "Q2(e)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch5:e20108c6"], ["sas:ch5:0731e833", "sas:ch3:987baba1"]],
      hazardMalRules: [],
      examinerNote: "Compute a convergence test explicitly. A qualitative statement about factorial growth is insufficient."
    },
    {
      id: "sas:2024-25:Q2(g)", parentPaperYear: "2024-25",
      parentQNum: "Q2(g)", subPart: "Q2(g)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch4:485f3cbc", "sas:ch4:09427212"]],
      hazardMalRules: [],
      examinerNote: "Write the diagonal convolution and bound its magnitude away from zero to apply the null test."
    },
    {
      id: "sas:2024-25:Q2(h)", parentPaperYear: "2024-25",
      parentQNum: "Q2(h)", subPart: "Q2(h)",
      marks: 6, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch6:8715bdf2", "sas:ch3:7b792c01", "sas:ch6:792d5dac", "sas:ch4:391ae982"]],
      hazardMalRules: [{ id: "M-SAS-LIMSUP-DROP", kappa: 0.4 }, { id: "M-SAS-ENDPOINTS", kappa: 0.35 }],
      examinerNote: "The even and odd coefficient roots have different limits. At the negative endpoint compare the two subseries."
    },
    {
      id: "sas:2023-24:Q1(a)", parentPaperYear: "2023-24",
      parentQNum: "Q1(a)", subPart: "Q1(a)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:276029ac"]],
      hazardMalRules: [{ id: "M-MFC-QUANT-FLIP", kappa: 0.4 }],
      examinerNote: "The examiner identified answers that fixed one N before all tolerances."
    },
    {
      id: "sas:2023-24:Q1(c)", parentPaperYear: "2023-24",
      parentQNum: "Q1(c)", subPart: "Q1(c)",
      marks: 6, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:eda3d01b", "sas:ch2:b9d9f879"]],
      hazardMalRules: [],
      examinerNote: "Evaluate the rational limit and squeeze the power sequence from above and below."
    },
    {
      id: "sas:2023-24:Q1(e)", parentPaperYear: "2023-24",
      parentQNum: "Q1(e)", subPart: "Q1(e)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:2de060f6", "sas:ch2:276029ac"]],
      hazardMalRules: [],
      examinerNote: "Bound the ratio below by c/2, then choose a common cutoff for that bound and the growth threshold."
    },
    {
      id: "sas:2023-24:Q1(f)", parentPaperYear: "2023-24",
      parentQNum: "Q1(f)", subPart: "Q1(f)",
      marks: 6, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch5:e20108c6", "sas:ch4:0f44f791"]],
      hazardMalRules: [],
      examinerNote: "Compute consecutive ratios and test the absolute terms of the signed factorial series."
    },
    {
      id: "sas:2023-24:Q2(a)", parentPaperYear: "2023-24",
      parentQNum: "Q2(a)", subPart: "Q2(a)",
      marks: 5, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch2:88c999a3", "sas:ch2:eda3d01b"]],
      hazardMalRules: [],
      examinerNote: "Distinguish a positive limit from zero. The positive sequence 2⁻ⁿ supplies a counterexample at zero."
    },
    {
      id: "sas:2023-24:Q2(c)", parentPaperYear: "2023-24",
      parentQNum: "Q2(c)", subPart: "Q2(c)",
      marks: 4, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:4e4ac7bf", "sas:ch3:80ad626d", "sas:ch2:b9d9f879"]],
      hazardMalRules: [],
      examinerNote: "Apply Stolz with ln n as denominator and bound its logarithmic increment."
    },
    {
      id: "sas:2023-24:Q2(e)", parentPaperYear: "2023-24",
      parentQNum: "Q2(e)", subPart: "Q2(e)",
      marks: 3, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch3:a3de2e6e", "sas:ch3:8a897cd5"]],
      hazardMalRules: [{ id: "M-SAS-ADJ-CAUCHY", kappa: 0.4 }],
      examinerNote: "For harmonic partial sums the gaps from n to 2n stay at least 1/2 while adjacent gaps vanish."
    },
    {
      id: "sas:2023-24:Q2(f)", parentPaperYear: "2023-24",
      parentQNum: "Q2(f)", subPart: "Q2(f)",
      marks: 2, recurrenceWeight: 1 / 3, syllabusScope: "core",
      conceptClauses: [["sas:ch1:9b4b69ff", "sas:ch1:2e272ef3", "sas:ch2:276029ac"]],
      hazardMalRules: [{ id: "M-SAS-CIRCULAR", kappa: 0.35 }],
      examinerNote: "Use the supremum to produce one term above L−ε. Monotonicity then controls every later term."
    },
    {
      id: "sas:Seminar 1:sas-ch1-ex3:Proof 1", parentPaperYear: "Seminar 1",
      parentQNum: "sas-ch1-ex3", subPart: "Proof 1",
      marks: 0, recurrenceWeight: 0, syllabusScope: "core",
      conceptClauses: [["sas:ch1:01f6cf10", "sas:ch1:986c6e84"]],
      hazardMalRules: [],
      examinerNote: "Choose a fraction in lowest terms and explain why the parity argument forces a common factor."
    },
    {
      id: "sas:Seminar 1:sas-ch1-ex4:Proof 2", parentPaperYear: "Seminar 1",
      parentQNum: "sas-ch1-ex4", subPart: "Proof 2",
      marks: 0, recurrenceWeight: 0, syllabusScope: "core",
      conceptClauses: [["sas:ch1:9b4b69ff", "sas:ch1:01f6cf10"]],
      hazardMalRules: [],
      examinerNote: "Justify the claimed set of upper bounds and construct a smaller rational upper bound for each candidate."
    },
    {
      id: "sas:Seminar 1:sas-ch1-ex5:Proof 3", parentPaperYear: "Seminar 1",
      parentQNum: "sas-ch1-ex5", subPart: "Proof 3",
      marks: 0, recurrenceWeight: 0, syllabusScope: "core",
      conceptClauses: [["sas:ch1:9b4b69ff", "sas:ch1:2e272ef3"]],
      hazardMalRules: [],
      examinerNote: "Under the boundedness assumption take sup ℕ and find n above sup ℕ−1. Its successor contradicts the bound."
    },
    {
      id: "sas:Seminar 1:sas-ch1-ex6:Proof 4", parentPaperYear: "Seminar 1",
      parentQNum: "sas-ch1-ex6", subPart: "Proof 4",
      marks: 0, recurrenceWeight: 0, syllabusScope: "core",
      conceptClauses: [["sas:ch1:2e272ef3", "sas:ch1:986c6e84"]],
      hazardMalRules: [],
      examinerNote: "Justify the integer choice between Nx and Ny even when one or both endpoints are nonpositive."
    }
  ]
};
