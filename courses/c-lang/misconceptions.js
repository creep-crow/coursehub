CourseHub.data("c-lang").misconceptions = [
  {
    id: "M-C-INT-DIV", courseId: "c-lang",
    titleZh: "赋值目标与整数除法", titleEn: "Integer division before assignment",
    buggyRuleZh: "把整数相除的结果存入 double，会自动保留小数部分。",
    buggyRuleEn: "Assigning an integer quotient to a double preserves its fractional part.",
    corruptsNodeIds: ["c-lang:ch2:3ef268ec", "c-lang:ch2:56656ad3"], interferesAcross: [],
    manifestedInExamIds: ["c-lang:exam:16 Projects:Projects 1.1 – 1.4 (Part 1 · Fundamentals)"],
    scope: "Division with two integer operands in C", exemptions: [],
    counterexampleZh: "double r = 5/9; 先执行整数除法得到 0，再转换为 0.0。把式子改为 5.0/9 后，除法才按浮点运算。",
    counterexampleEn: "In double r = 5/9; the division produces 0, which converts to 0.0. Writing 5.0/9 makes the division itself floating-point.",
    examinerNote: "Chapter 2’s Fahrenheit conversion and Project 1.1 use a fractional scale factor.",
    verifierSignature: "Predicts a fractional result for integer division from the destination type alone.", kappa: 0.4
  },
  {
    id: "M-C-SCANF-NL", courseId: "c-lang",
    titleZh: "字符输入会读到上次留下的换行", titleEn: "A pending newline before a character conversion",
    buggyRuleZh: "scanf 的 %c 会自动跳过数字输入后留下的换行。",
    buggyRuleEn: "The %c conversion automatically skips the newline following a number.",
    corruptsNodeIds: ["c-lang:ch3:64ffc4fa"], interferesAcross: [],
    manifestedInExamIds: ["c-lang:exam:Lab 04–07:Lab 05 · Demo & More Practice 1"],
    scope: "Consecutive formatted reads from the same C input stream", exemptions: [],
    counterexampleZh: "输入 7、换行、Y 时，%d 读完 7 后，紧接着的 %c 读到 '\\n'。若要读下一个非空白字符，可用格式串 \" %c\"。",
    counterexampleEn: "With input 7, newline, Y, %d consumes the 7 and a following %c consumes '\\n'. A leading space in \" %c\" skips whitespace before reading the next character.",
    examinerNote: "Programs 3.10–3.11 and Lab 05 distinguish buffered whitespace from a user’s next choice.",
    verifierSignature: "Predicts the next non-whitespace character for a bare %c with a pending newline.", kappa: 0.3
  },
  {
    id: "M-C-ARR-LVALUE", courseId: "c-lang",
    titleZh: "数组名与可赋值的指针变量", titleEn: "An array name as an assignment target",
    buggyRuleZh: "数组名常转换为指针，所以可以把另一数组的地址赋给它。",
    buggyRuleEn: "Since an array often converts to a pointer, its name can be reassigned to another array.",
    corruptsNodeIds: ["c-lang:ch11:79c5c5fd", "c-lang:ch11:5f2655c1"], interferesAcross: [],
    manifestedInExamIds: [], scope: "Assignment to a declared array object in C", exemptions: [],
    counterexampleZh: "声明 int a[2], b[2]; 后，a = b 违反赋值约束。若另声明 int *p = a;，则可执行 p = b，两个数组仍各占原来的存储空间。",
    counterexampleEn: "After int a[2], b[2]; the assignment a = b violates an assignment constraint. With int *p = a; the assignment p = b is valid and both arrays retain their storage.",
    examinerNote: "Chapter 11 §11.3 distinguishes an array object from a pointer variable.",
    verifierSignature: "Accepts assignment to a whole array because its name can decay to a pointer.", kappa: 0.35
  },
  {
    id: "M-C-UB-MEMORY", courseId: "c-lang",
    titleZh: "释放后仍按原值读取内存", titleEn: "Predicting a value after free",
    buggyRuleZh: "只要没有再次申请内存，释放后的指针仍可读出原值。",
    buggyRuleEn: "A pointer to freed storage still yields its old value until another allocation reuses the storage.",
    corruptsNodeIds: ["c-lang:ch13:47e39014", "c-lang:ch13:8756cfb3"], interferesAcross: [],
    manifestedInExamIds: ["c-lang:exam:Lab 11–14:Lab 13 · Titles 13-1 to 13-5"],
    scope: "Access beyond the lifetime of allocated storage", exemptions: [],
    counterexampleZh: "设 p 指向成功分配的 int。执行 *p = 7; free(p); 后再读 *p 就产生未定义行为，即使中间没有其他分配。",
    counterexampleEn: "Let p point to a successfully allocated int. After *p = 7; free(p); reading *p has undefined behavior even with no intervening allocation.",
    examinerNote: "Chapter 13 §13.1 and Lab 13 cover ownership and the end of an allocation’s lifetime.",
    verifierSignature: "Assigns a guaranteed value to a read after free.", kappa: 0.45
  },
  {
    id: "M-C-SCANF-ADDRESS", courseId: "c-lang",
    titleZh: "整数输入缺少目标地址", titleEn: "Passing an integer value to scanf",
    buggyRuleZh: "scanf 用 %d 读整数时，像 printf 一样传入整型变量的值即可。",
    buggyRuleEn: "An int value is a suitable argument for scanf’s %d conversion just as it is for printf’s %d.",
    corruptsNodeIds: ["c-lang:ch3:a0ddaa2a", "c-lang:ch2:093f9cd4"], interferesAcross: [],
    manifestedInExamIds: [], scope: "The destination argument of an unsuppressed scanf %d conversion", exemptions: [],
    counterexampleZh: "若 int n = 3;，scanf(\"%d\", n) 传入的是整数 3，无法提供写入 n 的位置。成功匹配输入时需要 int *，应传 &n。",
    counterexampleEn: "With int n = 3; scanf(\"%d\", n) supplies the integer 3. A matching conversion needs an int * designating writable storage, which &n supplies.",
    examinerNote: "Chapter 3, Program 3.9 explains the destination argument for each conversion.",
    verifierSignature: "Passes a scalar int where a %d input conversion requires int *.", kappa: 0.4
  },
  {
    id: "M-C-ASSIGN-CONDITION", courseId: "c-lang",
    titleZh: "把条件中的赋值当成比较", titleEn: "Reading assignment as equality in a condition",
    buggyRuleZh: "if (x = k) 会判断 x 的原值是否等于 k。",
    buggyRuleEn: "An if (x = k) condition tests whether the original x equals k.",
    corruptsNodeIds: ["c-lang:ch4:5ec9490e", "c-lang:ch3:c6bbbfea"], interferesAcross: [],
    manifestedInExamIds: [], scope: "Scalar integer assignment in a C condition", exemptions: [],
    counterexampleZh: "当 x 原为 0 时，if (x = 2) 把 2 写入 x，并进入分支。若写 if (x == 2)，比较结果为假且 x 仍为 0。",
    counterexampleEn: "Starting with x equal to 0, if (x = 2) stores 2 and takes the branch. The comparison if (x == 2) would be false and leave x at 0.",
    examinerNote: "Chapter 4 §4.5 lists assignment in place of equality among common errors.",
    verifierSignature: "Traces an assignment condition using the old value of its left operand as an equality test.", kappa: 0.3
  },
  {
    id: "M-C-STRING-TERMINATOR", courseId: "c-lang",
    titleZh: "字符数组缺少字符串终止符", titleEn: "A character array without a string terminator",
    buggyRuleZh: "只要字符数组由字符串字面量初始化，就一定能安全调用 strlen。",
    buggyRuleEn: "Any C character array initialized from a string literal can safely be passed to strlen.",
    corruptsNodeIds: ["c-lang:ch9:952a4abf", "c-lang:ch9:57782d4c"], interferesAcross: [],
    manifestedInExamIds: [], scope: "Fixed-size C character arrays and string library preconditions", exemptions: [],
    counterexampleZh: "在 C 中 char s[3] = \"cat\"; 的三个位置恰好存放 c、a、t，没有 '\\0'。strlen(s) 的行为未定义；char s[] = \"cat\"; 会留出第四个位置。",
    counterexampleEn: "In C, char s[3] = \"cat\"; fills all three elements with letters. With no '\\0' in s, strlen(s) has undefined behavior. The declaration char s[] = \"cat\"; reserves a fourth element.",
    examinerNote: "Chapter 9 §§9.1–9.2 covers array capacity and the precondition for strlen.",
    verifierSignature: "Predicts strlen from the declared array size without checking for a null character.", kappa: 0.35
  }
];
