// Practice rubric for Lab Sheets 01–14 and Mini Projects 1.1–4.4.
// The archive gives no numeric rubric. These 100 practice points allocate 2–4 per target.
// Each inner clause is one complete route through the mapped concepts. Alternative routes are separate clauses.
CourseHub.data("c-lang").examBlueprint = {
  paperMaxMarks: 100,
  courseId: "c-lang",
  items: [
    {
      id: "c-lang:Lab 01–03:Lab 01 · Demo & More Practice 1–3:Demo and practice 1–3", parentPaperYear: "Lab 01–03",
      parentQNum: "Lab 01 · Demo & More Practice 1–3", subPart: "Demo and practice 1–3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch2:e13c2dcd", "c-lang:ch2:574c840a", "c-lang:ch2:3ef268ec"]],
      hazardMalRules: [],
      examinerNote: "Use the requested line breaks and retain the fractional rate in the simple-interest calculation."
    },
    {
      id: "c-lang:Lab 01–03:Lab 02 · Demo & More Practice 1–4:Demo and practice 1–4", parentPaperYear: "Lab 01–03",
      parentQNum: "Lab 02 · Demo & More Practice 1–4", subPart: "Demo and practice 1–4",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch1:3be92b9b", "c-lang:ch3:4b478382", "c-lang:ch3:a0ddaa2a"]],
      hazardMalRules: [{ id: "M-C-SCANF-NL", kappa: 0.3 }],
      examinerNote: "Read four characters, reverse the six-position shift and display the numeric character codes."
    },
    {
      id: "c-lang:Lab 01–03:Lab 03 · Demo & More Practice 1–2:Demo and practice 1–2", parentPaperYear: "Lab 01–03",
      parentQNum: "Lab 03 · Demo & More Practice 1–2", subPart: "Demo and practice 1–2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch3:f6059ddd", "c-lang:ch3:64178362"]],
      hazardMalRules: [],
      examinerNote: "Compute Heron’s semiperimeter before taking the square root. Apply two-decimal formatting at output."
    },
    {
      id: "c-lang:Lab 04–07:Lab 04 · Demo & More Practice 1–2:Demo and practice 1–2", parentPaperYear: "Lab 04–07",
      parentQNum: "Lab 04 · Demo & More Practice 1–2", subPart: "Demo and practice 1–2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch4:657bb0c3", "c-lang:ch4:5ec9490e", "c-lang:ch3:a0ddaa2a"]],
      hazardMalRules: [{ id: "M-C-ASSIGN-CONDITION", kappa: 0.3 }, { id: "M-C-SCANF-ADDRESS", kappa: 0.4 }],
      examinerNote: "Test the divisor inside its switch case and classify the integer boundary at 5 correctly."
    },
    {
      id: "c-lang:Lab 04–07:Lab 05 · Demo & More Practice 1:Demo and practice 1", parentPaperYear: "Lab 04–07",
      parentQNum: "Lab 05 · Demo & More Practice 1", subPart: "Demo and practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch3:64ffc4fa", "c-lang:ch5:446d9269", "c-lang:ch4:3138af24"]],
      hazardMalRules: [{ id: "M-C-SCANF-NL", kappa: 0.3 }],
      examinerNote: "Skip pending whitespace before the coupon choice and compare the discounted unit prices across products."
    },
    {
      id: "c-lang:Lab 04–07:Lab 06 · Demo & More Practice 1–2:Demo and practice 1–2", parentPaperYear: "Lab 04–07",
      parentQNum: "Lab 06 · Demo & More Practice 1–2", subPart: "Demo and practice 1–2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch5:188e53de", "c-lang:ch6:18f3c5ed", "c-lang:ch6:f2c8a2bf", "c-lang:ch6:93a353b3"]],
      hazardMalRules: [],
      examinerNote: "Stop output at x or EOF and match the square function’s parameter and return type to its prototype."
    },
    {
      id: "c-lang:Lab 04–07:Lab 07 · Demo 7-1, 7-2 & More Practice 1–2:Titles 7-1, 7-2 and practice 1–2", parentPaperYear: "Lab 04–07",
      parentQNum: "Lab 07 · Demo 7-1, 7-2 & More Practice 1–2", subPart: "Titles 7-1, 7-2 and practice 1–2",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch7:436c17b7", "c-lang:ch7:26f54b5d", "c-lang:ch7:335f5037"]],
      hazardMalRules: [],
      examinerNote: "Trace the shadowed variable, write multiple results through pointers and supply a base case for sum."
    },
    {
      id: "c-lang:Lab 08–10:Lab 08 · Demo 8-1, 8-2 & More Practice 1:Practice 1", parentPaperYear: "Lab 08–10",
      parentQNum: "Lab 08 · Demo 8-1, 8-2 & More Practice 1", subPart: "Practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch8:65c59315", "c-lang:ch8:ef88ad08", "c-lang:ch3:a0ddaa2a"]],
      hazardMalRules: [{ id: "M-C-SCANF-ADDRESS", kappa: 0.4 }],
      examinerNote: "Fill the two columns using A[i] and A[9−i] for indices 0 through 9."
    },
    {
      id: "c-lang:Lab 08–10:Lab 09 · Demo 9-1 & More Practice 1:Demo 9-1 and practice 1", parentPaperYear: "Lab 08–10",
      parentQNum: "Lab 09 · Demo 9-1 & More Practice 1", subPart: "Demo 9-1 and practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch9:c1ad645b", "c-lang:ch9:952a4abf", "c-lang:ch7:335f5037"]],
      hazardMalRules: [{ id: "M-C-STRING-TERMINATOR", kappa: 0.35 }],
      examinerNote: "Count matches in a bounded line and terminate the recursive length calculation at the null character."
    },
    {
      id: "c-lang:Lab 08–10:Lab 10 · Demo 10-1, 10-2 & More Practice 1:Practice 1", parentPaperYear: "Lab 08–10",
      parentQNum: "Lab 10 · Demo 10-1, 10-2 & More Practice 1", subPart: "Practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch10:6d924a76", "c-lang:ch10:40605891", "c-lang:ch3:f6059ddd"]],
      hazardMalRules: [],
      examinerNote: "Open in append mode and write each record with its transformed mark while preserving earlier records."
    },
    {
      id: "c-lang:Lab 11–14:Lab 11 · Demo 11-1 & More Practice 1:Demo 11-1 and practice 1", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 11 · Demo 11-1 & More Practice 1", subPart: "Demo 11-1 and practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch11:d4dce4f1", "c-lang:ch11:79c5c5fd"]],
      hazardMalRules: [{ id: "M-C-ARR-LVALUE", kappa: 0.35 }],
      examinerNote: "Walk within the array to find its minimum and exchange corresponding elements through pointers."
    },
    {
      id: "c-lang:Lab 11–14:Lab 12 · Demo 12-1, 12-2 & More Practice 1:Demos 12-1, 12-2 and practice 1", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 12 · Demo 12-1, 12-2 & More Practice 1", subPart: "Demos 12-1, 12-2 and practice 1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch12:4e5d7787", "c-lang:ch12:d98a6e0d", "c-lang:ch6:63ccdbde"]],
      hazardMalRules: [],
      examinerNote: "Select members with dot on an object and arrow through its pointer. Pass the student record to display."
    },
    {
      id: "c-lang:Lab 11–14:Lab 13 · Titles 13-1 to 13-5:Titles 13-1 to 13-3", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 13 · Titles 13-1 to 13-5", subPart: "Titles 13-1 to 13-3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch13:8756cfb3", "c-lang:ch13:52fae1ba"]],
      hazardMalRules: [{ id: "M-C-UB-MEMORY", kappa: 0.45 }],
      examinerNote: "Check allocation, preserve the original block on resize failure and release the final allocation."
    },
    {
      id: "c-lang:Lab 11–14:Lab 13 · Titles 13-1 to 13-5:Title 13-4", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 13 · Titles 13-1 to 13-5", subPart: "Title 13-4",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch13:715ae000", "c-lang:ch13:ba24a606"]],
      hazardMalRules: [{ id: "M-C-UB-MEMORY", kappa: 0.45 }],
      examinerNote: "Serve from the front and reset the rear when the last queue node is removed."
    },
    {
      id: "c-lang:Lab 11–14:Lab 13 · Titles 13-1 to 13-5:Title 13-5", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 13 · Titles 13-1 to 13-5", subPart: "Title 13-5",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch13:1f47127d", "c-lang:ch13:ba24a606"]],
      hazardMalRules: [{ id: "M-C-UB-MEMORY", kappa: 0.45 }],
      examinerNote: "Push and pop at the top. Save the successor before freeing the popped node."
    },
    {
      id: "c-lang:Lab 11–14:Lab 14 · Titles 14-1 to 14-3:Titles 14-1 to 14-3", parentPaperYear: "Lab 11–14",
      parentQNum: "Lab 14 · Titles 14-1 to 14-3", subPart: "Titles 14-1 to 14-3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch14:ebb5c65c", "c-lang:ch14:a91e19fa", "c-lang:ch14:bd5ed767"]],
      hazardMalRules: [],
      examinerNote: "Distinguish the type alias, the six bitwise results under the stated representation, and macro argument stringizing."
    },
    {
      id: "c-lang:16 Projects:Projects 1.1 – 1.4 (Part 1 · Fundamentals):1.1", parentPaperYear: "16 Projects",
      parentQNum: "Projects 1.1 – 1.4 (Part 1 · Fundamentals)", subPart: "1.1",
      marks: 2, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch2:56656ad3"]],
      hazardMalRules: [{ id: "M-C-INT-DIV", kappa: 0.4 }],
      examinerNote: "Use a floating-point scale factor in the Celsius–Fahrenheit conversion."
    },
    {
      id: "c-lang:16 Projects:Projects 1.1 – 1.4 (Part 1 · Fundamentals):1.2", parentPaperYear: "16 Projects",
      parentQNum: "Projects 1.1 – 1.4 (Part 1 · Fundamentals)", subPart: "1.2",
      marks: 2, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch1:63864825", "c-lang:ch3:64178362"]],
      hazardMalRules: [],
      examinerNote: "Check the radius and align diameter, circumference and area to the requested precision."
    },
    {
      id: "c-lang:16 Projects:Projects 1.1 – 1.4 (Part 1 · Fundamentals):1.3", parentPaperYear: "16 Projects",
      parentQNum: "Projects 1.1 – 1.4 (Part 1 · Fundamentals)", subPart: "1.3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch2:3ef268ec", "c-lang:ch5:446d9269", "c-lang:ch8:65c59315"]],
      hazardMalRules: [],
      examinerNote: "Extract remainders in the selected base, reverse their order and handle zero."
    },
    {
      id: "c-lang:16 Projects:Projects 1.1 – 1.4 (Part 1 · Fundamentals):1.4", parentPaperYear: "16 Projects",
      parentQNum: "Projects 1.1 – 1.4 (Part 1 · Fundamentals)", subPart: "1.4",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch3:f6059ddd", "c-lang:ch5:73450467"]],
      hazardMalRules: [],
      examinerNote: "Use the periodic rate and number of periods, then report the interest earned in each year."
    },
    {
      id: "c-lang:16 Projects:Projects 2.1 – 2.4 (Part 2 · Flow of Control):2.1", parentPaperYear: "16 Projects",
      parentQNum: "Projects 2.1 – 2.4 (Part 2 · Flow of Control)", subPart: "2.1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch4:92071d65", "c-lang:ch5:73450467"]],
      hazardMalRules: [],
      examinerNote: "Test century exceptions and continue until five leap years have been printed."
    },
    {
      id: "c-lang:16 Projects:Projects 2.1 – 2.4 (Part 2 · Flow of Control):2.2", parentPaperYear: "16 Projects",
      parentQNum: "Projects 2.1 – 2.4 (Part 2 · Flow of Control)", subPart: "2.2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch5:45308996", "c-lang:ch3:64178362"]],
      hazardMalRules: [],
      examinerNote: "Use separate row and column indices and align the headers with the products."
    },
    {
      id: "c-lang:16 Projects:Projects 2.1 – 2.4 (Part 2 · Flow of Control):2.3", parentPaperYear: "16 Projects",
      parentQNum: "Projects 2.1 – 2.4 (Part 2 · Flow of Control)", subPart: "2.3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch5:45308996"]],
      hazardMalRules: [],
      examinerNote: "Derive the leading spaces and ascending and descending digits from the current row."
    },
    {
      id: "c-lang:16 Projects:Projects 2.1 – 2.4 (Part 2 · Flow of Control):2.4", parentPaperYear: "16 Projects",
      parentQNum: "Projects 2.1 – 2.4 (Part 2 · Flow of Control)", subPart: "2.4",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch7:335f5037", "c-lang:ch7:87b49a68", "c-lang:ch8:65c59315"]],
      hazardMalRules: [],
      examinerNote: "Compare recursive call counts with and without a persistent cache of previously computed terms."
    },
    {
      id: "c-lang:16 Projects:Projects 3.1 – 3.4 (Part 3 · Completing the Basics):3.1", parentPaperYear: "16 Projects",
      parentQNum: "Projects 3.1 – 3.4 (Part 3 · Completing the Basics)", subPart: "3.1",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch8:ff8218e3", "c-lang:ch8:27d34eb5", "c-lang:ch2:3ef268ec"]],
      hazardMalRules: [{ id: "M-C-INT-DIV", kappa: 0.4 }],
      examinerNote: "Sort a copy for the median and average both middle values for an even count."
    },
    {
      id: "c-lang:16 Projects:Projects 3.1 – 3.4 (Part 3 · Completing the Basics):3.2", parentPaperYear: "16 Projects",
      parentQNum: "Projects 3.1 – 3.4 (Part 3 · Completing the Basics)", subPart: "3.2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch9:57782d4c", "c-lang:ch9:b4ca8c7e"]],
      hazardMalRules: [{ id: "M-C-STRING-TERMINATOR", kappa: 0.35 }],
      examinerNote: "Compare characters from both ends after case conversion and handle empty input."
    },
    {
      id: "c-lang:16 Projects:Projects 3.1 – 3.4 (Part 3 · Completing the Basics):3.3", parentPaperYear: "16 Projects",
      parentQNum: "Projects 3.1 – 3.4 (Part 3 · Completing the Basics)", subPart: "3.3",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch9:b4ca8c7e", "c-lang:ch2:3ef268ec"]],
      hazardMalRules: [],
      examinerNote: "Wrap within the appropriate alphabet for each case and preserve nonletters."
    },
    {
      id: "c-lang:16 Projects:Projects 3.1 – 3.4 (Part 3 · Completing the Basics):3.4", parentPaperYear: "16 Projects",
      parentQNum: "Projects 3.1 – 3.4 (Part 3 · Completing the Basics)", subPart: "3.4",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch10:40605891", "c-lang:ch9:9fc5b2eb", "c-lang:ch12:f30e8d7d"]],
      hazardMalRules: [],
      examinerNote: "Finish the final token at EOF, accumulate word frequencies and rank the entries."
    },
    {
      id: "c-lang:16 Projects:Projects 4.1 – 4.4 (Part 4 · Additional Topics):4.1", parentPaperYear: "16 Projects",
      parentQNum: "Projects 4.1 – 4.4 (Part 4 · Additional Topics)", subPart: "4.1",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch7:26f54b5d"]],
      hazardMalRules: [],
      examinerNote: "Exchange the pointed-to integers and show that their addresses stay fixed."
    },
    {
      id: "c-lang:16 Projects:Projects 4.1 – 4.4 (Part 4 · Additional Topics):4.2", parentPaperYear: "16 Projects",
      parentQNum: "Projects 4.1 – 4.4 (Part 4 · Additional Topics)", subPart: "4.2",
      marks: 3, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch12:f30e8d7d", "c-lang:ch8:27d34eb5"]],
      hazardMalRules: [],
      examinerNote: "Store each student’s fields together and average GPA over the populated records."
    },
    {
      id: "c-lang:16 Projects:Projects 4.1 – 4.4 (Part 4 · Additional Topics):4.3", parentPaperYear: "16 Projects",
      parentQNum: "Projects 4.1 – 4.4 (Part 4 · Additional Topics)", subPart: "4.3",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch13:52fae1ba", "c-lang:ch13:47e39014"]],
      hazardMalRules: [{ id: "M-C-UB-MEMORY", kappa: 0.45 }],
      examinerNote: "Maintain size and capacity across resizing, insertion and removal. Preserve the allocation on failure."
    },
    {
      id: "c-lang:16 Projects:Projects 4.1 – 4.4 (Part 4 · Additional Topics):4.4", parentPaperYear: "16 Projects",
      parentQNum: "Projects 4.1 – 4.4 (Part 4 · Additional Topics)", subPart: "4.4",
      marks: 4, recurrenceWeight: 1, syllabusScope: "core",
      conceptClauses: [["c-lang:ch13:be6f1e2a", "c-lang:ch13:ba24a606", "c-lang:ch10:40605891"]],
      hazardMalRules: [{ id: "M-C-UB-MEMORY", kappa: 0.45 }],
      examinerNote: "Maintain name order, relink on deletion, round-trip the saved records and free the list."
    }
  ]
};
