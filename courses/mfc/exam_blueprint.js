// Representative subparts of eight marked papers. Each paper has equal recurrence weight (1/8 per observation).
// Chapters 13–14 use the ungraded companion exercise IDs and carry zero exam weight.
// Each inner clause is one complete route through the mapped concepts. Alternative routes are separate clauses.
CourseHub.data("mfc").examBlueprint = {
  paperMaxMarks: 100,
  courseId: "mfc",
  items: [
    {
      id: "mfc:2025-26:Q1(a)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(a)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:1bd87336"]],
      hazardMalRules: [],
      examinerNote: "For each negative threshold specify a punctured neighbourhood on which f lies below it."
    },
    {
      id: "mfc:2025-26:Q1(c)", parentPaperYear: "2025-26",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(c)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch4:6bf7aad0", "mfc:ch4:b54ac120", "mfc:ch5:2d62dabd"]],
      hazardMalRules: [{ id: "M-MFC-CONT-DIFF", kappa: 0.3 }],
      examinerNote: "Check positivity of the logarithm’s argument and justify differentiability of the composition."
    },
    {
      id: "mfc:2025-26:Q2(a–d)", parentPaperYear: "2025-26",
      parentQNum: "Question 2 (a)–(d) & Official Feedback", subPart: "Q2(a–d)",
      marks: 25, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:1bd87336", "mfc:ch1:f9206f92", "mfc:ch3:c34ffb54", "mfc:ch6:d5b03013", "mfc:ch6:0ff2725f"]],
      hazardMalRules: [],
      examinerNote: "Repair each faulty inference. Compare image limits in (c) and check the endpoint as a global candidate in (d)."
    },
    {
      id: "mfc:2025-26:Q3(b)", parentPaperYear: "2025-26",
      parentQNum: "Question 3 (a)–(f)", subPart: "Q3(b)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch10:2411735e", "mfc:ch10:3517831e"]],
      hazardMalRules: [],
      examinerNote: "Change both integration bounds when substituting u = x³+1."
    },
    {
      id: "mfc:2025-26:Q3(d)", parentPaperYear: "2025-26",
      parentQNum: "Question 3 (a)–(f)", subPart: "Q3(d)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch11:96e6a6c5", "mfc:ch10:6f117d5f"]],
      hazardMalRules: [],
      examinerNote: "Rewrite tan²x and keep the boundary term when integrating by parts."
    },
    {
      id: "mfc:2024-25:Q1(b)", parentPaperYear: "2024-25",
      parentQNum: "Question 1 (a)–(d)", subPart: "Q1(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch4:e56e4a49", "mfc:ch4:6bf7aad0", "mfc:ch4:b54ac120", "mfc:ch5:2d62dabd"]],
      hazardMalRules: [],
      examinerNote: "Examine the endpoint of the square-root expression separately from the open positive domain."
    },
    {
      id: "mfc:2024-25:Q2(a)", parentPaperYear: "2024-25",
      parentQNum: "Question 2 (a)–(c) & Official Feedback", subPart: "Q2(a)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch1:f9206f92"]],
      hazardMalRules: [],
      examinerNote: "Use the order definitions directly. Strict monotonicity distinguishes the images of distinct inputs."
    },
    {
      id: "mfc:2024-25:Q3(b)", parentPaperYear: "2024-25",
      parentQNum: "Question 3 (a)–(f)", subPart: "Q3(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch10:bb417bb8", "mfc:ch10:4048794e"]],
      hazardMalRules: [],
      examinerNote: "Separate the linear factors and give the primitive on intervals avoiding the poles."
    },
    {
      id: "mfc:2024-25:Q3(e)", parentPaperYear: "2024-25",
      parentQNum: "Question 3 (a)–(f)", subPart: "Q3(e)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch9:ca446c02", "mfc:ch5:d6f98e92"], ["mfc:ch9:ca446c02", "mfc:ch4:e56e4a49"]],
      hazardMalRules: [{ id: "M-MFC-LHOP-HYP", kappa: 0.4 }],
      examinerNote: "Differentiate the accumulation function using continuity, or recognize its difference quotient at zero."
    },
    {
      id: "mfc:2024-25:Q4(e)", parentPaperYear: "2024-25",
      parentQNum: "Question 4 (d)–(e)", subPart: "Q4(e)",
      marks: 10, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:9f2df6d5", "mfc:ch8:e1f571aa"]],
      hazardMalRules: [],
      examinerNote: "Use each geometric subinterval’s own width and take the common limit of the two sums."
    },
    {
      id: "mfc:2023-24:Q1(e)", parentPaperYear: "2023-24",
      parentQNum: "Question 1 (a)–(f)", subPart: "Q1(e)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch5:ea2bfaa5"]],
      hazardMalRules: [],
      examinerNote: "Differentiate implicitly before substituting the given point to find the slope and tangent line."
    },
    {
      id: "mfc:2023-24:Q1(f)", parentPaperYear: "2023-24",
      parentQNum: "Question 1 (a)–(f)", subPart: "Q1(f)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch5:d6f98e92", "mfc:ch5:0de2c28d"]],
      hazardMalRules: [{ id: "M-MFC-LHOP-HYP", kappa: 0.4 }],
      examinerNote: "Justify L’Hôpital’s rule at each application."
    },
    {
      id: "mfc:2023-24:Q3(a)", parentPaperYear: "2023-24",
      parentQNum: "Question 3 (a), (c), (d) & Official Feedback", subPart: "Q3(a)",
      marks: 8, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:b45ac632", "mfc:ch1:23c22758", "mfc:ch3:c34ffb54"]],
      hazardMalRules: [{ id: "M-MFC-SQUEEZE-SIGN", kappa: 0.3 }],
      examinerNote: "Use absolute values for the two-sided bound and separate rational and irrational approaches in (iii)."
    },
    {
      id: "mfc:2023-24:Q3(b)", parentPaperYear: "2023-24",
      parentQNum: "Question 3 (b)", subPart: "Q3(b)",
      marks: 7, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch7:54339100", "mfc:ch7:5cd84c16", "mfc:ch9:ca446c02"]],
      hazardMalRules: [],
      examinerNote: "Use the centre x₀ = 1 and include the Lagrange remainder with its intermediate point."
    },
    {
      id: "mfc:2023-24:Q4(b)", parentPaperYear: "2023-24",
      parentQNum: "Question 4 (a)–(b)", subPart: "Q4(b)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:b7a35fe6", "mfc:ch8:e1f571aa"]],
      hazardMalRules: [],
      examinerNote: "Choose a sign-changing function with constant absolute value and show its Darboux gap persists."
    },
    {
      id: "mfc:2022-23:Q1(b)", parentPaperYear: "2022-23",
      parentQNum: "Question 1 (a)–(c)", subPart: "Q1(b)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch2:0463250f", "mfc:ch2:43933bd7"]],
      hazardMalRules: [],
      examinerNote: "Bound the absolute error by 1/n and give an integer cutoff that ensures strict inequality."
    },
    {
      id: "mfc:2022-23:Q2(b)", parentPaperYear: "2022-23",
      parentQNum: "Question 2 (a)–(d) & Official Feedback", subPart: "Q2(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:1bd87336", "mfc:ch1:23c22758"]],
      hazardMalRules: [],
      examinerNote: "Use the paper’s positive exponent convention to bound the magnitude by a negative power of the distance from zero."
    },
    {
      id: "mfc:2022-23:Q3(a)(ii–iii)", parentPaperYear: "2022-23",
      parentQNum: "Question 3 (a)–(b)", subPart: "Q3(a)(ii–iii)",
      marks: 12, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:9f2df6d5", "mfc:ch8:e1f571aa"]],
      hazardMalRules: [],
      examinerNote: "Sum both geometric progressions in closed form before proving the value from the definition."
    },
    {
      id: "mfc:2022-23:Q5(b)", parentPaperYear: "2022-23",
      parentQNum: "Question 5 (b)–(c) & Official Feedback", subPart: "Q5(b)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch6:0ff2725f", "mfc:ch1:e72b5693"]],
      hazardMalRules: [{ id: "M-MFC-CANCEL-DOM", kappa: 0.35 }],
      examinerNote: "Mark the two excluded points and analyse critical points on each component of the domain."
    },
    {
      id: "mfc:2022-23:Q6(b)", parentPaperYear: "2022-23",
      parentQNum: "Question 6 (b)", subPart: "Q6(b)",
      marks: 5, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:e1f571aa", "mfc:ch8:9f2df6d5"]],
      hazardMalRules: [],
      examinerNote: "Control the sum of widths where oscillation exceeds ε by bounding the total upper–lower sum gap."
    },
    {
      id: "mfc:2021-22:Q2(d)", parentPaperYear: "2021-22",
      parentQNum: "Question 2 (a)–(d), Question 5 (a)–(c) & Official Feedback", subPart: "Q2(d)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:b45ac632", "mfc:ch1:23c22758"]],
      hazardMalRules: [{ id: "M-MFC-SQUEEZE-SIGN", kappa: 0.3 }],
      examinerNote: "Use the bound by the absolute value of x on both sides of zero."
    },
    {
      id: "mfc:2021-22:Q5(c)", parentPaperYear: "2021-22",
      parentQNum: "Question 2 (a)–(d), Question 5 (a)–(c) & Official Feedback", subPart: "Q5(c)",
      marks: 6, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch3:0a199849"]],
      hazardMalRules: [],
      examinerNote: "Apply the intermediate value theorem to f(x)−x, allowing either endpoint to be a fixed point."
    },
    {
      id: "mfc:2021-22:Q6(b)", parentPaperYear: "2021-22",
      parentQNum: "Question 6 (a)–(b)", subPart: "Q6(b)",
      marks: 10, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch11:b8bff5c5", "mfc:ch10:6f117d5f"]],
      hazardMalRules: [],
      examinerNote: "Derive the two-step Wallis recurrence and use the correct base value for each parity."
    },
    {
      id: "mfc:2020-21:Q1(a)", parentPaperYear: "2020-21",
      parentQNum: "Question 1 (a)–(e) & Official Feedback", subPart: "Q1(a)",
      marks: 2, recurrenceWeight: 1 / 8, syllabusScope: "legacy",
      conceptClauses: [["mfc:ch3:c34ffb54"]],
      hazardMalRules: [{ id: "M-MFC-QUANT-FLIP", kappa: 0.4 }],
      examinerNote: "Choose δ after ε and require the same δ for every pair of points in the interval."
    },
    {
      id: "mfc:2020-21:Q2(a)", parentPaperYear: "2020-21",
      parentQNum: "Question 2 (a), (b), (d)(1), (e) & Official Feedback", subPart: "Q2(a)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch2:0463250f"]],
      hazardMalRules: [],
      examinerNote: "State the tail condition with one cutoff for every index beyond it."
    },
    {
      id: "mfc:2020-21:Q3a(2)", parentPaperYear: "2020-21",
      parentQNum: "Question 3 a.(1)–(3)", subPart: "Q3a(2)",
      marks: 3, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:b7a35fe6", "mfc:ch8:9f2df6d5"]],
      hazardMalRules: [],
      examinerNote: "Choose two dense sets of inputs whose values differ by 2020 on every subinterval."
    },
    {
      id: "mfc:2019-20:Q1(a)", parentPaperYear: "2019-20",
      parentQNum: "Section A · Questions 1, 2 & 3", subPart: "Q1(a)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch1:7d9bf1fa", "mfc:ch1:f9206f92"]],
      hazardMalRules: [],
      examinerNote: "Specify the codomain when stating surjectivity and both conditions for bijectivity."
    },
    {
      id: "mfc:2019-20:Q5(c)", parentPaperYear: "2019-20",
      parentQNum: "Section A · Questions 5 & 6(a)", subPart: "Q5(c)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch8:9a66ee90", "mfc:ch9:896a189f", "mfc:ch10:c47eb1cb"]],
      hazardMalRules: [],
      examinerNote: "Use continuity to identify the common Darboux limit and evaluate the arctangent primitive."
    },
    {
      id: "mfc:2019-20:Q11(a)", parentPaperYear: "2019-20",
      parentQNum: "Section C & D · Questions 9(b)(iii–iv), 11 & 12(a–b)", subPart: "Q11(a)",
      marks: 2, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch9:5ba4bc7d", "mfc:ch9:fefb7c9a"]],
      hazardMalRules: [],
      examinerNote: "Define the function at the singular endpoint as required by the domain, then evaluate the one-sided improper limit."
    },
    {
      id: "mfc:2018-19:Q2(a)", parentPaperYear: "2018-19",
      parentQNum: "Section A · Questions 1, 2 & 3", subPart: "Q2(a)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch5:2d62dabd"]],
      hazardMalRules: [],
      examinerNote: "Use the inverse difference quotient and specify where the original derivative is nonzero."
    },
    {
      id: "mfc:2018-19:Q8(b)", parentPaperYear: "2018-19",
      parentQNum: "Section B · Questions 7, 8, 9 & Official Feedback", subPart: "Q8(b)",
      marks: 9, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch6:0ff2725f"]],
      hazardMalRules: [],
      examinerNote: "Check for a sign change of the second derivative at every candidate for inflexion."
    },
    {
      id: "mfc:2018-19:Q11(b)", parentPaperYear: "2018-19",
      parentQNum: "Section B (Part 3) · Questions 11 & 12(a–b)", subPart: "Q11(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch9:ca446c02", "mfc:ch4:6bf7aad0"]],
      hazardMalRules: [],
      examinerNote: "Differentiate the variable lower bound and retain the minus sign from the orientation."
    },
    {
      id: "mfc:2018-19:Q12(b)", parentPaperYear: "2018-19",
      parentQNum: "Section B (Part 3) · Questions 11 & 12(a–b)", subPart: "Q12(b)",
      marks: 4, recurrenceWeight: 1 / 8, syllabusScope: "core",
      conceptClauses: [["mfc:ch12:3a810eee"]],
      hazardMalRules: [],
      examinerNote: "Split the integral at a fixed cutoff. Control the tail by the limit assumption and divide the initial integral by x."
    },
    {
      id: "mfc:Lecture companions:mfc-lec-13-1:Companion 1", parentPaperYear: "Lecture companions",
      parentQNum: "mfc-lec-13-1", subPart: "Companion 1",
      marks: 0, recurrenceWeight: 0, syllabusScope: "optional",
      conceptClauses: [["mfc:ch13:9748f94c"]],
      hazardMalRules: [],
      examinerNote: "State the open domain and hold the other coordinate fixed when taking each partial derivative."
    },
    {
      id: "mfc:Lecture companions:mfc-lec-14-1:Companion 1", parentPaperYear: "Lecture companions",
      parentQNum: "mfc-lec-14-1", subPart: "Companion 1",
      marks: 0, recurrenceWeight: 0, syllabusScope: "optional",
      conceptClauses: [["mfc:ch14:818939eb", "mfc:ch14:8e329a63"]],
      hazardMalRules: [],
      examinerNote: "Include speed in ds and distinguish reversing direction from traversing a segment twice."
    }
  ]
};
