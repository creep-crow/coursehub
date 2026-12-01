/* Course: c-lang | ch15.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch15 = {
  id: "ch15",
  number: "Chapter 15",
  titleEn: "A Brief Introduction to C++",
  titleZh: "第十五章：从 C 迈向 C++ 与面向对象程序设计导论",
  subtitleEn: "Procedural C++ ('a better C', iostream, references, overloading, new/delete), Object-Oriented C++ (classes, encapsulation, constructors/destructors), inheritance, polymorphism, and STL.",
  subtitleZh: "面向过程的 C++（iostream 输入输出流、引用、函数重载、new/delete）、面向对象三要素（类与封装、继承、虚函数多态）及 STL 标准模板库导览。",
  examWeight: "承上启下拓展（约 5–10 分，常考 C 与 C++ 语法对比、cout/cin 流运算符、面向对象三大特性与类访问控制）",
  keyTakeaways: [
    {
      en: "Developed by Bjarne Stroustrup at Bell Labs (1979, released 1985), C++ evolved from C ('a better C') and supports both procedural programming and object-oriented programming (OOP); it is not a strict superset of C.",
      zh: "由 Bjarne Stroustrup 于 1979 年在贝尔实验室设计（1985 年正式发布）的 C++ 在 C 的基础上发展而来，常被称为“更好的 C”，同时支持面向过程与面向对象程序设计（OOP），但不是 C 的严格超集。"
    },
    {
      en: "C++ replaces &lt;stdio.h&gt;'s printf/scanf with &lt;iostream&gt;'s type-safe stream insertion (std::cout << expr) and stream extraction (std::cin >> var) operators inside namespace std.",
      zh: "C++ 使用 &lt;iostream&gt; 头文件与 std 命名空间中的类型安全流插入运算符（cout << 表达式）和流提取运算符（cin >> 变量）替代了 C 语言需要格式控制符的 printf/scanf。"
    },
    {
      en: "The three pillars of Object-Oriented Programming (OOP) in C++ are: (1) Class construction & Encapsulation, (2) Inheritance (base/parent class to derived/child class), and (3) Polymorphism via virtual functions.",
      zh: "C++ 面向对象程序设计的三大支柱（PPT Ch15 必背）：① 类的构造与封装（Class construction & Encapsulation）；② 继承（Inheritance）；③ 多态（Polymorphism，通过 virtual 虚函数实现动态绑定）。"
    },
    {
      en: "In a C++ class, members are private by default (accessible only inside the class); in a struct, members are public by default. If a derived object may be deleted through a base pointer, the base destructor must be virtual; otherwise that deletion has undefined behavior. A protected non-virtual destructor is an alternative when such deletion is prohibited.",
      zh: "在 C++ 中，class 的成员访问权限默认为 private（私有），而 struct 默认为 public（公有）。如果允许通过基类指针删除派生类对象，基类析构函数应为 virtual，否则该删除属于未定义行为；若禁止这种删除，也可使用受保护的非虚析构函数。"
    }
  ],
  sections: [
    {
      id: "15.1",
      titleEn: "15.1 Procedural Programming in C++: C++ and Its Relationship to C",
      titleZh: "15.1 面向过程的 C++：C++ 与 C 的关系",
      intuition: {
        en: String.raw`<p>C is a <strong>procedural language</strong> built around functions operating on separate data structures. Starting in 1979 at Bell Labs, <strong>Bjarne Stroustrup</strong> extended C into <strong>C++</strong> (first commercial release in 1985). Notice the clever name: <code>++</code> is C's increment operator, symbolizing the evolutionary next step of C!</p>
        <p>Even before you write a single class, C++ acts as <strong>"a better C"</strong>: it introduces type-safe stream I/O (<code>cout &lt;&lt;</code> and <code>cin &gt;&gt;</code> without format-string vulnerabilities), reference variables (<code>int &amp;r</code>) instead of raw pointers for pass-by-reference, function overloading, and <code>new</code>/<code>delete</code>.</p><p>C++ is not a strict superset of C: some valid C programs need changes to compile as C++.</p>`,
        zh: String.raw`<p>C 语言是一门典型的<strong>面向过程（Procedural）</strong>语言，核心是编写函数来操作分离的数据。1979 年，贝尔实验室的 <strong>Bjarne Stroustrup（本贾尼·斯特劳斯特卢普）</strong>在 C 语言基础上引入类与面向对象机制，并于 1985 年正式发布 <strong>C++</strong>（名字中的 <code>++</code> 正是 C 语言的自增运算符，寓意“C 的进化版”）。</p>
        <p>即使完全不使用面向对象特性，C++ 也被誉为<strong>“更好的 C（a better C）”</strong>：它提供了无需记忆 <code>%d/%lf</code> 的类型安全流输入输出（<code>cout &lt;&lt;</code> 与 <code>cin &gt;&gt;</code>）、比指针更直观安全的引用变量（<code>int &amp;ref</code>）、函数重载、默认参数以及 <code>new</code>/<code>delete</code> 运算符。</p><p>C++ 并非 C 的严格超集：有些合法 C 程序需要修改后才能作为 C++ 编译。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 15.1 — Stream I/O (<iostream>, namespace std, cout <<, cin >>, endl)",
          labelZh: "核心概念 15.1 —— C++ 标准输入输出流（<iostream>、std 命名空间、cout << 与 cin >>）",
          contentEn: String.raw`<p>A standard procedural C++ program replaces <code>&lt;stdio.h&gt;</code> with <code>&lt;iostream&gt;</code> and accesses library names from the <code>std</code> namespace:</p>
          <pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

int main() {
    int age;
    cout &lt;&lt; "Enter your age: ";   /* Prompt before cin (good practice!) */
    cin  &gt;&gt; age;                  /* Stream extraction operator &gt;&gt;      */
    cout &lt;&lt; "You are " &lt;&lt; age &lt;&lt; " years old." &lt;&lt; endl;
    return 0;
}</pre>
          <ul>
            <li><strong>Why <code>namespace std</code>?</strong> Large programs often combine multiple libraries whose function or variable names might collide. Grouping all C++ standard library identifiers inside <code>namespace std</code> prevents global name pollution. You can either write <code>std::cout</code> explicitly or place <code>using namespace std;</code> at the top of a small program.</li>
            <li><strong><code>cout &lt;&lt; expr1 &lt;&lt; ... &lt;&lt; exprN;</code>:</strong> Uses the <strong>stream insertion operator <code>&lt;&lt;</code></strong> (arrows point <em>into</em> <code>cout</code>). Automatically detects each expression's type—no <code>%d</code> or <code>%f</code> needed!</li>
            <li><strong><code>cin &gt;&gt; var1 &gt;&gt; ... &gt;&gt; varN;</code>:</strong> Uses the <strong>stream extraction operator <code>&gt;&gt;</code></strong> (arrows point from <code>cin</code> <em>into</em> the variable). Notice you pass <code>age</code> directly, <strong>not</strong> <code>&amp;age</code>, because <code>operator&gt;&gt;</code> takes a C++ reference!</li>
            <li><strong><code>endl</code> vs. <code>'\n'</code> (PPT Ch15 Note):</strong> <code>endl</code> is equivalent to outputting C's newline character <code>'\n'</code> followed immediately by a stream <code>flush()</code> call. (And yes, C's <code>printf</code> remains valid in C++ via <code>&lt;cstdio&gt;</code> when fine-grained format specifiers or maximum I/O speed are needed!)</li>
          </ul>`,
          contentZh: String.raw`<p>在 C++ 中编写过程式程序时，主要变化是引入头文件 <code>&lt;iostream&gt;</code> 与标准命名空间 <code>std</code>，并使用流对象进行输入输出：</p>
          <pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

int main() {
    int age;
    cout &lt;&lt; "Enter your age: ";   /* 良好习惯：在 cin 前先打印提示信息 */
    cin  &gt;&gt; age;                  /* 流提取运算符 &gt;&gt;（无需取地址符 &amp;！） */
    cout &lt;&lt; "You are " &lt;&lt; age &lt;&lt; " years old." &lt;&lt; endl;
    return 0;
}</pre>
          <ul>
            <li><strong>为什么引入 <code>namespace std</code>（命名空间）？</strong> 为了防止大型工程中不同库的标识符发生重名冲突，C++ 将标准库的所有名称都封装在 <code>std</code> 命名空间内。可以通过 <code>std::cout</code> 显式限定，也可以在文件顶部声明 <code>using namespace std;</code>。</li>
            <li><strong>标准输出 <code>cout &lt;&lt; expr1 &lt;&lt; ... &lt;&lt; exprN;</code>：</strong> 使用<strong>流插入运算符 <code>&lt;&lt;</code></strong>（箭头方向指向 <code>cout</code>），编译器会在编译期自动识别右侧表达式的类型，无需再写 <code>%d</code>、<code>%f</code>、<code>%s</code>！</li>
            <li><strong>标准输入 <code>cin &gt;&gt; var1 &gt;&gt; ... &gt;&gt; varN;</code>：</strong> 使用<strong>流提取运算符 <code>&gt;&gt;</code></strong>（箭头方向从 <code>cin</code> 指向变量），自动跳过前导空白符，且 благодаря C++ 引用机制，变量前<strong>不需要加取地址符 <code>&amp;</code></strong>！</li>
            <li><strong><code>endl</code> 与 <code>'\n'</code> 的关系（PPT Ch15 注文重点）：</strong> <code>endl</code> 等价于输出换行符 <code>'\n'</code> 并紧接着调用一次输出缓冲区刷新函数 <code>flush()</code>。（此外，C++ 通过 <code>&lt;cstdio&gt;</code> 完全兼容 C 的 <code>printf</code>，在需要精密格式对齐或极速 I/O 时依然常用。）</li>
          </ul>`
        },
        {
          type: "definition",
          labelEn: "Concept 15.2 — 'Better C' Upgrades: References (&), Function Overloading, Default Args & new/delete",
          labelZh: "核心概念 15.2 —— C++ 对过程式编程的四大增强：引用（&）、函数重载、默认参数与 new/delete",
          contentEn: String.raw`<table class="course-table">
            <thead>
              <tr><th>Feature</th><th>C Approach</th><th>C++ Approach &amp; Advantage</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Pass by Reference</strong></td><td>Pass pointers explicitly: <code>void swap(int *a, int *b)</code> called as <code>swap(&amp;x, &amp;y);</code></td><td>Use reference parameters (aliases): <code>void swap(int &amp;a, int &amp;b)</code> called cleanly as <code>swap(x, y);</code></td></tr>
              <tr><td><strong>Read-Only Large Structs</strong></td><td>Pass pointer: <code>void print(const Big *p)</code></td><td>Pass <strong><code>const</code> reference</strong>: <code>void print(const Big &amp;b)</code> — avoids copying the object AND prevents accidental modification or <code>NULL</code> pointers!</td></tr>
              <tr><td><strong>Function Overloading</strong></td><td>Must invent distinct names: <code>abs_i(int)</code>, <code>fabs(double)</code></td><td>Multiple functions can share the <strong>same name</strong> as long as their parameter lists differ in count or types: <code>int max(int, int)</code> and <code>double max(double, double)</code>.</td></tr>
              <tr><td><strong>Heap Allocation</strong></td><td><code>int *p = (int *)malloc(sizeof(int));</code><br><code>free(p);</code></td><td><code>int *p = new int(42);</code> / <code>delete p;</code><br>Arrays: <code>int *a = new int[n];</code> / <code>delete[] a;</code> (automatically calls constructors &amp; destructors!).</td></tr>
            </tbody>
          </table>`,
          contentZh: String.raw`<table class="course-table">
            <thead>
              <tr><th>语言特性</th><th>C 语言做法</th><th>C++ 做法与核心优势</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>引用传参（References）</strong></td><td>必须显式传指针：<code>void swap(int *a, int *b)</code>，调用写 <code>swap(&amp;x, &amp;y);</code></td><td>使用引用形参（变量的别名）：<code>void swap(int &amp;a, int &amp;b)</code>，调用直接写 <code>swap(x, y);</code>，无需解引用且不存在空引用。</td></tr>
              <tr><td><strong>大对象只读传参（<code>const &amp;</code>）</strong></td><td>传常量指针：<code>void show(const Doc *p)</code></td><td>传<strong>常引用 <code>const Doc &amp;d</code></strong>（思考题重点）：既避免了按值传递拷贝大对象的昂贵开销，又由编译器强制禁止函数内修改原对象！</td></tr>
              <tr><td><strong>函数重载（Overloading）</strong></td><td>同名函数非法，必须起不同名字：<code>abs()</code>、<code>labs()</code>、<code>fabs()</code></td><td>允许定义<strong>同名函数</strong>，只要形参列表的参数个数或类型不同，编译器会自动匹配对应版本。</td></tr>
              <tr><td><strong>动态内存管理（<code>new</code> / <code>delete</code>）</strong></td><td><code>malloc</code> / <code>calloc</code> 与 <code>free</code>（仅分配原始字节，不调构造/析构函数）</td><td>单个对象：<code>T *p = new T(args);</code> 与 <code>delete p;</code><br>动态数组：<code>T *a = new T[n];</code> 与 <code>delete[] a;</code>（自动调用构造函数与析构函数！）。</td></tr>
            </tbody>
          </table>`
        }
      ]
    },
    {
      id: "15.2",
      titleEn: "15.2 Object-Oriented C++: Classes, Objects, and Encapsulation",
      titleZh: "15.2 面向对象的 C++：类（Class）、对象（Object）与封装",
      intuition: {
        en: String.raw`<p>In C, a <code>struct</code> is a passive bag of public variables; any function anywhere in the program can reach in and corrupt its fields (e.g., setting a bank account balance or a circle's radius to <code>-999</code>). <strong>Object-Oriented Programming (OOP)</strong> bundles the data and the functions that operate on that data together into a single programmer-defined type called a <strong>class</strong>, hiding internal data as <code>private</code> so it can only be modified through validated <code>public</code> member functions!</p>`,
        zh: String.raw`<p>在 C 语言中，结构体 <code>struct</code> 只是一个毫无防备的公开数据包，程序里的任何函数都能随意篡改其内部成员（比如把银行账户余额或圆的半径直接改成负数 <code>-999</code>）。<strong>面向对象程序设计（OOP）</strong>将数据（属性）与操作这些数据的函数（方法）捆绑在同一个程序员自定义数据类型——<strong>类（Class）</strong>中，并通过 <code>private</code> 将内部数据隐藏起来，只允许外界通过受控的 <code>public</code> 成员函数进行交互（即<strong>封装 Encapsulation</strong>）！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 15.3 — Classes, Access Specifiers (private, public, protected), Constructors & Destructors",
          labelZh: "核心概念 15.3 —— 类的定义、访问控制符（private/public/protected）、构造函数与析构函数",
          contentEn: String.raw`<p>An <strong>object</strong> is a concrete runtime instance of a <strong>class</strong>. Inside a class definition:</p>
          <ul>
            <li><strong><code>private</code> (default for <code>class</code>):</strong> Members can ONLY be accessed by member functions of the same class (and <code>friend</code>s). Not accessible from outside or even from derived classes!</li>
            <li><strong><code>protected</code>:</strong> Like <code>private</code> to the outside world, EXCEPT that <strong>derived (child) classes ARE allowed to access <code>protected</code> members</strong>.</li>
            <li><strong><code>public</code> (default for <code>struct</code>):</strong> Members form the external interface and can be accessed anywhere the object is visible.</li>
            <li><strong>Constructor (<code>ClassName(...)</code>):</strong> Special member function with the exact same name as the class and no return type; runs automatically whenever an object is created to initialize its data members.</li>
            <li><strong>Destructor (<code>~ClassName()</code>):</strong> Special member function prefixed with <code>~</code>, taking no parameters and returning nothing; runs automatically when an object goes out of scope or is <code>delete</code>d to release resources (RAII: Resource Acquisition Is Initialization).</li>
          </ul>
          <pre class="code-snippet">#include &lt;iostream&gt;
#include &lt;string&gt;

class Dog {
private:
    std::string name;                          /* Encapsulated data member */
public:
    Dog(const std::string &amp;n) : name(n) {}     /* Constructor with member initializer list */
    ~Dog() { /* Runs automatically when Dog object is destroyed */ }
    void bark() const {                        /* const method: promises not to modify *this */
        std::cout &lt;&lt; name &lt;&lt; " says woof!\n";
    }
};

int main() {
    Dog d("Rex");  /* Instantiates object d and invokes Dog("Rex") constructor */
    d.bark();      /* Invokes public member function: prints "Rex says woof!" */
    return 0;      /* ~Dog() destructor runs automatically here! */
}</pre>`,
          contentZh: String.raw`<p><strong>类（Class）</strong>是程序员自定义的数据类型蓝图，而<strong>对象（Object）</strong>是类在内存中的具体实例。类的核心构成包括：</p>
          <ul>
            <li><strong><code>private</code>（私有，<code>class</code> 的默认权限）：</strong> 仅供本类的成员函数内部访问，类外部及派生类均不可直接访问。</li>
            <li><strong><code>protected</code>（保护，思考题重点）：</strong> 对类外部依然不可见（如同 <code>private</code>），但<strong>允许其派生类（子类）的成员函数直接访问</strong>！</li>
            <li><strong><code>public</code>（公有，<code>struct</code> 的默认权限）：</strong> 构成类的对外公开接口，在任何地方均可通过 <code>对象.成员</code> 或 <code>指针-&gt;成员</code> 访问。</li>
            <li><strong>构造函数（Constructor，<code>类名(...)</code>）：</strong> 与类同名、无返回类型的特殊成员函数，在创建对象时由编译器<strong>自动调用</strong>，负责完成数据成员的初始化。</li>
            <li><strong>析构函数（Destructor，<code>~类名()</code>）：</strong> 函数名为波浪号加类名、无参数且无返回值，在栈对象离开作用域或堆对象被 <code>delete</code> 时<strong>自动调用</strong>，负责清理和释放对象占用的动态资源（避免内存泄漏！）。</li>
          </ul>
          <pre class="code-snippet">#include &lt;iostream&gt;
#include &lt;string&gt;

class Dog {
private:
    std::string name;                          /* 私有数据成员（外部无法直接改 d.name） */
public:
    Dog(const std::string &amp;n) : name(n) {}     /* 构造函数（使用成员初始化列表） */
    ~Dog() { /* 析构函数：当 d 离开作用域时自动执行 */ }
    void bark() const {                        /* 常成员函数 const：承诺不修改对象成员 */
        std::cout &lt;&lt; name &lt;&lt; " says woof!\n";
    }
};

int main() {
    Dog d("Rex");  /* 创建对象 d，自动调用构造函数 Dog("Rex") */
    d.bark();      /* 调用公有成员函数，输出: Rex says woof! */
    return 0;      /* main 结束，d 离开作用域，自动调用 ~Dog() 析构函数！ */
}</pre>`
        }
      ]
    },
    {
      id: "15.3",
      titleEn: "15.3 Inheritance, Polymorphism & the Standard Template Library (STL)",
      titleZh: "15.3 继承（Inheritance）、多态（Polymorphism）与标准模板库（STL）",
      intuition: {
        en: String.raw`<p>According to Bronson PPT Ch15, a true Object-Oriented language requires three features:</p>
        <ol>
          <li><strong>Class Construction:</strong> Creating encapsulated user-defined types.</li>
          <li><strong>Inheritance:</strong> Deriving a child/subclass (e.g., <code>Circle</code>, <code>Rectangle</code>) from a thoroughly tested parent/base class (e.g., <code>Shape</code>), reusing existing code without having to retest the base class.</li>
          <li><strong>Polymorphism ("many forms"):</strong> Allowing the exact same operation call—such as <code>s-&gt;area()</code> on a <code>Shape *s</code> pointer—to automatically invoke <code>Circle::area()</code> when <code>s</code> points to a <code>Circle</code>, and <code>Rectangle::area()</code> when <code>s</code> points to a <code>Rectangle</code>!</li>
        </ol>`,
        zh: String.raw`<p>教材 PPT 第 15 章明确指出，一门真正的面向对象语言必须具备<strong>三大核心特征</strong>：</p>
        <ol>
          <li><strong>类的构造（Class Construction）：</strong> 创建封装了数据与操作的自定义类型。</li>
          <li><strong>继承（Inheritance）：</strong> 从已经充分测试的父类/基类（Base/Parent Class，如 <code>Shape</code>）派生出子类/派生类（Derived/Child Class，如 <code>Circle</code>），在不修改、不重测基类代码的前提下实现代码复用与功能扩展。</li>
          <li><strong>多态（Polymorphism，“多种形态”）：</strong> 同一个操作名称（如通过基类指针调用 <code>s-&gt;area()</code>）在作用于基类或不同派生类对象时，在运行时动态触发各自专属的实现版本！</li>
        </ol>`
      },
      concepts: [
        {
          type: "theorem",
          labelEn: "Concept 15.4 — Inheritance, Virtual Functions, Abstract Classes & Virtual Destructors",
          labelZh: "核心概念 15.4 —— 派生类继承语法、纯虚函数抽象类、override 与虚析构函数",
          contentEn: String.raw`<p>In C++, runtime polymorphism works via <code>virtual</code> functions:</p>
          <pre class="code-snippet">#include &lt;iostream&gt;

class Shape {
public:
    virtual double area() const = 0; /* Pure virtual (= 0): makes Shape an abstract class */
    virtual ~Shape() {}              /* Needed here: deletion through Shape* must be safe. */
};

class Circle : public Shape {        /* Circle inherits publicly from base class Shape */
private:
    double r;
public:
    Circle(double r_) : r(r_) {}
    double area() const override {   /* override verifies signature matches base virtual fn */
        return 3.14159 * r * r;
    }
};

int main() {
    Shape *s = new Circle(2.0);
    std::cout &lt;&lt; "area = " &lt;&lt; s-&gt;area() &lt;&lt; "\n"; /* Dynamically dispatches Circle::area() -> 12.5664 */
    delete s;                                    /* Calls ~Circle() then ~Shape() safely */
    return 0;
}</pre>
          <ul>
            <li><strong>Pure Virtual Function (<code>= 0</code>) &amp; Abstract Class:</strong> Writing <code>virtual double area() const = 0;</code> declares that every concrete shape must have an <code>area()</code>, even though a generic <code>Shape</code> has no formula of its own. A class with at least one pure virtual function is <strong>abstract</strong> (you cannot instantiate <code>Shape s;</code> directly, only derived classes like <code>Circle</code> that implement <code>area()</code>).</li>
            <li><strong>Why is a <code>virtual</code> destructor needed for deletion through a base pointer?</strong> When you execute <code>delete s;</code> where <code>s</code> has static type <code>Shape *</code> but points to a <code>Circle</code> object on the heap, if <code>~Shape()</code> is <strong>not</strong> <code>virtual</code>, the deletion has undefined behavior; no particular destructor-call sequence is guaranteed. Making <code>virtual ~Shape()</code> ensures <code>~Circle()</code> runs first, followed by <code>~Shape()</code>.</li>
            <li><strong>What does <code>override</code> do?</strong> It tells the compiler to verify that the method actually overrides a <code>virtual</code> function in the base class with the exact same parameter types and <code>const</code> qualifier—catching typos at compile time!</li>
            <li><strong>Composition vs. Inheritance:</strong> Use <strong>inheritance</strong> for an <em>"is-a"</em> relationship (a <code>Circle</code> <em>is a</em> <code>Shape</code>); use <strong>composition</strong> (putting one class as a data member inside another) for a <em>"has-a"</em> relationship (a <code>Car</code> <em>has an</em> <code>Engine</code>).</li>
          </ul>`,
          contentZh: String.raw`<p>在 C++ 中，运行时多态通过 <code>virtual</code>（虚函数）实现：</p>
          <pre class="code-snippet">#include &lt;iostream&gt;

class Shape {
public:
    virtual double area() const = 0; /* 纯虚函数 (= 0)：使 Shape 成为抽象基类 */
    virtual ~Shape() {}              /* 此处允许经基类指针删除，所以使用虚析构函数。 */
};

class Circle : public Shape {        /* Circle 公有继承自基类 Shape */
private:
    double r;
public:
    Circle(double r_) : r(r_) {}
    double area() const override {   /* override 让编译器检查是否准确重写了基类虚函数 */
        return 3.14159 * r * r;
    }
};

int main() {
    Shape *s = new Circle(2.0);
    std::cout &lt;&lt; "area = " &lt;&lt; s-&gt;area() &lt;&lt; "\n"; /* 动态绑定调用 Circle::area() -> 12.5664 */
    delete s;                                    /* 安全调用 ~Circle() 及 ~Shape() */
    return 0;
}</pre>
          <ul>
            <li><strong>纯虚函数（<code>= 0</code>）与抽象类（Abstract Class）：</strong> <code>virtual double area() const = 0;</code> 表示基类只規定接口而不提供默认实现。包含纯虚函数的类称为<strong>抽象类</strong>，不能直接实例化对象（<code>Shape x;</code> 报错），只能作为基类指针指向实现了该纯虚函数的派生类对象。</li>
            <li><strong>通过基类指针删除派生类对象：</strong>这里执行 <code>delete s;</code> 时，基类析构函数须为虚函数，否则属于未定义行为，不能预测只调用基类析构函数。使用虚析构函数后，先调用派生类析构函数，再调用基类析构函数。</li>
            <li><strong>思考题 2：<code>override</code> 关键字的作用是什么？</strong> 显式告知编译器该函数旨在重写基类的虚函数；若函数名拼错、参数类型或 <code>const</code> 属性与基类不一致，编译器会立即报错。</li>
            <li><strong>思考题 3：何时优先选组合（Composition）而非继承（Inheritance）？</strong> 当两个类是 <strong>“是一个（is-a）”</strong> 关系时用继承（如 <code>Circle</code> 是一种 <code>Shape</code>）；当是 <strong>“有一个（has-a）”</strong> 关系时应优先选组合（例如 <code>Car</code> 内部包含一个 <code>Engine</code> 成员变量，而非让汽车继承自发动机）。</li>
          </ul>`
        },
        {
          type: "definition",
          labelEn: "Concept 15.5 — The Standard Template Library (STL) & C vs. C++ Selection Guide",
          labelZh: "核心概念 15.5 —— 标准模板库（STL）、C 与 C++ 选型指南及常见编程错误",
          contentEn: String.raw`<p>Remember building dynamic arrays with <code>realloc</code> and linked lists in Chapter 13? C++'s <strong>Standard Template Library (STL)</strong> provides battle-tested, generic containers and algorithms out of the box:</p>
          <ul>
            <li><code>std::string</code> (in <code>&lt;string&gt;</code>): Safe, self-resizing text strings supporting <code>+</code> concatenation, <code>==</code> comparison, and <code>.size()</code>—replacing raw <code>char[]</code> buffers and <code>strcpy</code>/<code>strcat</code>/<code>strcmp</code>.</li>
            <li><code>std::vector&lt;T&gt;</code> (in <code>&lt;vector&gt;</code>): A generic dynamic array (just like our <code>DynArray</code> in Mini Project 4.3!) that grows automatically via <code>v.push_back(x)</code> and frees its own heap memory in its destructor.</li>
            <li><code>std::list&lt;T&gt;</code>, <code>std::stack&lt;T&gt;</code>, <code>std::queue&lt;T&gt;</code>, and <code>std::sort()</code> (in <code>&lt;algorithm&gt;</code>).</li>
          </ul>
          <p><strong>When to choose C vs. C++:</strong> Choose <strong>C</strong> for OS kernels (Linux), tiny embedded microcontrollers with strict memory footprints, and C ABI system libraries. Choose <strong>C++</strong> for large-scale applications, game engines, high-frequency trading, browsers, and complex data-structure/OOP systems.</p>`,
          contentZh: String.raw`<p>回想第 13 章我们手写 <code>realloc</code> 动态数组和链表的繁琐过程——C++ 的<strong>标准模板库（Standard Template Library, STL）</strong>直接内置了经过工业级优化的泛型容器与算法：</p>
          <ul>
            <li><code>std::string</code>（<code>&lt;string&gt;</code>）：自动管理内存的字符串类，直接支持 <code>s1 + s2</code> 拼接、<code>s1 == s2</code> 比较与 <code>s.length()</code>，告别 <code>strcpy</code> 越界风险。</li>
            <li><code>std::vector&lt;T&gt;</code>（<code>&lt;vector&gt;</code>）：泛型动态数组（正如我们在项目 4.3 手写的 <code>DynArray</code>！），调用 <code>v.push_back(x)</code> 按需自动扩容（具体增长倍率由实现决定），离开作用域时析构函数自动释放堆内存。</li>
            <li><code>std::stack&lt;T&gt;</code>、<code>std::queue&lt;T&gt;</code>、<code>std::list&lt;T&gt;</code> 以及 <code>&lt;algorithm&gt;</code> 中的泛型排序 <code>std::sort()</code>。</li>
          </ul>
          <p><strong>第十五章常见编程错误（PPT Ch15）：</strong> ① 拼错标准流对象名（如把 <code>cout</code> 误打成 <code>cot</code>）；② 字符串字面量漏写闭合双引号；③ 在连写输出/输入时漏写 <code>&lt;&lt;</code> 或 <code>&gt;&gt;</code> 分隔符，或搞反箭头方向（如写成 <code>cout &gt;&gt; x</code>）；④ 漏写语句末尾分号（尤其是 <code>class { ... };</code> 右花括号后的分号！）；⑤ 忘记在程序顶部包含 <code>#include &lt;iostream&gt;</code> 及 <code>using namespace std;</code>。</p>`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-15-1",
      sourceEn: "Section 15.1 — Migrating a Procedural C Program to C++ (stdio to iostream)",
      sourceZh: "15.1 节精讲练习 —— 将 C 语言过程式程序迁移为 C++（printf/scanf 转 cout/cin）",
      questionEn: String.raw`<p>Convert the following C program that computes the area and perimeter of a rectangle into an equivalent idiomatic C++ program using <code>&lt;iostream&gt;</code>, <code>using namespace std;</code>, <code>cin &gt;&gt;</code>, and <code>cout &lt;&lt;</code>:</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    double length, width;
    printf("Enter length and width: ");
    scanf("%lf %lf", &amp;length, &amp;width);
    printf("Area = %f, Perimeter = %f\n", length * width, 2 * (length + width));
    return 0;
}</pre>`,
      questionZh: String.raw`<p>将以下计算矩形面积与周长的 C 语言程序改写为等价的标准 C++ 程序（使用 <code>&lt;iostream&gt;</code>、<code>using namespace std;</code>、<code>cin &gt;&gt;</code> 与 <code>cout &lt;&lt;</code>）：</p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;

int main(void) {
    double length, width;
    printf("Enter length and width: ");
    scanf("%lf %lf", &amp;length, &amp;width);
    printf("Area = %f, Perimeter = %f\n", length * width, 2 * (length + width));
    return 0;
}</pre>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

int main() {
    double length, width;
    cout &lt;&lt; "Enter length and width: ";
    cin &gt;&gt; length &gt;&gt; width;
    cout &lt;&lt; "Area = " &lt;&lt; (length * width)
         &lt;&lt; ", Perimeter = " &lt;&lt; 2 * (length + width) &lt;&lt; endl;
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

int main() {
    double length, width;
    cout &lt;&lt; "Enter length and width: ";
    cin &gt;&gt; length &gt;&gt; width;
    cout &lt;&lt; "Area = " &lt;&lt; (length * width)
         &lt;&lt; ", Perimeter = " &lt;&lt; 2 * (length + width) &lt;&lt; endl;
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice that <code>cin &gt;&gt; length &gt;&gt; width;</code> chains multiple inputs using <code>&gt;&gt;</code> without <code>%lf</code> or <code>&amp;</code>, and <code>cout &lt;&lt;</code> chains text and arithmetic expressions using <code>&lt;&lt;</code>.`,
      keyPointZh: String.raw`注意 <code>cin &gt;&gt; length &gt;&gt; width;</code> 用 <code>&gt;&gt;</code> 串联多个输入变量，既不需要写 <code>%lf</code> 也不需要写取地址符 <code>&amp;</code>；<code>cout &lt;&lt;</code> 则用 <code>&lt;&lt;</code> 将字符串与数值表达式无缝拼接。`
    },
    {
      id: "lec-15-2",
      sourceEn: "Section 15.1 — C Pointers vs. C++ Reference Parameters & Function Overloading",
      sourceZh: "15.1 节进阶练习 —— C++ 引用传参（int &）与函数重载实战",
      questionEn: String.raw`<p>(a) Write a C++ function <code>void swapValues(int &amp;a, int &amp;b)</code> using <strong>reference parameters</strong> and overload it with <code>void swapValues(double &amp;a, double &amp;b)</code>.</p>
      <p>(b) Trace what happens when <code>main()</code> calls <code>swapValues(x, y)</code> on two <code>int</code>s and on two <code>double</code>s.</p>`,
      questionZh: String.raw`<p>(a) 使用 C++ <strong>引用形参（Reference Parameters）</strong>编写交换两个整数的函数 <code>void swapValues(int &amp;a, int &amp;b)</code>，并为其编写一个重载（Overloaded）版本 <code>void swapValues(double &amp;a, double &amp;b)</code>。</p>
      <p>(b) 说明在 <code>main()</code> 中分别对两个 <code>int</code> 变量和两个 <code>double</code> 变量调用 <code>swapValues(x, y)</code> 时的执行效果。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

void swapValues(int &amp;a, int &amp;b) {
    int temp = a;
    a = b;
    b = temp;
}

void swapValues(double &amp;a, double &amp;b) {
    double temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 10, y = 20;
    double u = 1.5, v = 9.8;
    swapValues(x, y); /* Calls int overload; x becomes 20, y becomes 10 */
    swapValues(u, v); /* Calls double overload; u becomes 9.8, v becomes 1.5 */
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; " | " &lt;&lt; u &lt;&lt; " " &lt;&lt; v &lt;&lt; endl;
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

void swapValues(int &amp;a, int &amp;b) {
    int temp = a;
    a = b;
    b = temp;
}

void swapValues(double &amp;a, double &amp;b) {
    double temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 10, y = 20;
    double u = 1.5, v = 9.8;
    swapValues(x, y); /* 自动匹配 int 重载版本；x 变为 20，y 变为 10 */
    swapValues(u, v); /* 自动匹配 double 重载版本；u 变为 9.8，v 变为 1.5 */
    cout &lt;&lt; x &lt;&lt; " " &lt;&lt; y &lt;&lt; " | " &lt;&lt; u &lt;&lt; " " &lt;&lt; v &lt;&lt; endl;
    return 0;
}</pre>`,
      keyPointEn: String.raw`Because <code>a</code> and <code>b</code> are declared as references (<code>int &amp;a</code>), they are aliases for the caller's variables <code>x</code> and <code>y</code>—modifying <code>a</code> directly modifies <code>x</code> without needing <code>*a</code> or <code>&amp;x</code>!`,
      keyPointZh: String.raw`由于形参声明为引用 <code>int &amp;a</code>，<code>a</code> 直接成为实参 <code>x</code> 的别名——对 <code>a</code> 赋值就是直接修改 <code>x</code> 本身，既省去了传地址 <code>&amp;x</code>，也省去了函数内的解引用 <code>*a</code>！`
    },
    {
      id: "lec-15-3",
      sourceEn: "Section 15.2 — Designing a C++ Class from a C Struct (BankAccount Encapsulation)",
      sourceZh: "15.2 节面向对象重构 —— 将 C 结构体升级为封装的 C++ 类（BankAccount）",
      questionEn: String.raw`<p>Design a C++ class <code>BankAccount</code> with:</p>
      <ul>
        <li><code>private</code> data members: <code>std::string owner</code> and <code>double balance</code>.</li>
        <li><code>public</code> constructor: <code>BankAccount(const std::string &amp;name, double initial)</code> that initializes <code>owner</code> and sets <code>balance</code> (or <code>0.0</code> if <code>initial &lt; 0</code>).</li>
        <li><code>public</code> methods: <code>void deposit(double amt)</code>, <code>bool withdraw(double amt)</code> (rejects if <code>amt &gt; balance</code>), and <code>double getBalance() const</code>.</li>
      </ul>`,
      questionZh: String.raw`<p>设计一个封装良好的 C++ 银行账户类 <code>BankAccount</code>：</p>
      <ul>
        <li><code>private</code> 私有数据成员：账户持有人姓名 <code>std::string owner</code> 与余额 <code>double balance</code>。</li>
        <li><code>public</code> 构造函数：<code>BankAccount(const std::string &amp;name, double initial)</code>，若初始金额小于 0 则将余额设为 0.0。</li>
        <li><code>public</code> 成员函数：存款 <code>void deposit(double amt)</code>、取款 <code>bool withdraw(double amt)</code>（余额不足时拒绝并返回 <code>false</code>）以及只读查询余额 <code>double getBalance() const</code>。</li>
      </ul>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
#include &lt;string&gt;

class BankAccount {
private:
    std::string owner;
    double      balance;
public:
    BankAccount(const std::string &amp;name, double initial)
        : owner(name), balance(initial &gt;= 0.0 ? initial : 0.0) {}

    void deposit(double amt) {
        if (amt &gt; 0.0) balance += amt;
    }

    bool withdraw(double amt) {
        if (amt &lt;= 0.0 || amt &gt; balance) return false;
        balance -= amt;
        return true;
    }

    double getBalance() const { return balance; }
};

int main() {
    BankAccount acct("Alice", 100.0);
    acct.deposit(50.0);
    acct.withdraw(30.0);
    std::cout &lt;&lt; "Balance: $" &lt;&lt; acct.getBalance() &lt;&lt; "\n"; /* Prints $120 */
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;
#include &lt;string&gt;

class BankAccount {
private:
    std::string owner;
    double      balance;
public:
    BankAccount(const std::string &amp;name, double initial)
        : owner(name), balance(initial &gt;= 0.0 ? initial : 0.0) {}

    void deposit(double amt) {
        if (amt &gt; 0.0) balance += amt;
    }

    bool withdraw(double amt) {
        if (amt &lt;= 0.0 || amt &gt; balance) return false;
        balance -= amt;
        return true;
    }

    double getBalance() const { return balance; }
};

int main() {
    BankAccount acct("Alice", 100.0);
    acct.deposit(50.0);
    acct.withdraw(30.0);
    std::cout &lt;&lt; "Balance: $" &lt;&lt; acct.getBalance() &lt;&lt; "\n"; /* 输出 $120 */
    return 0;
}</pre>`,
      keyPointEn: String.raw`Because <code>balance</code> is <code>private</code>, external code in <code>main()</code> cannot write <code>acct.balance = -5000;</code> (the compiler rejects it!). All changes must pass through the validation logic in <code>deposit()</code> and <code>withdraw()</code>.`,
      keyPointZh: String.raw`这就是封装（Encapsulation）的威力：由于 <code>balance</code> 是 <code>private</code> 私有的，<code>main()</code> 中若企图写 <code>acct.balance = -5000;</code> 会直接被编译器拦截报错！所有余额变动都必须经过 <code>deposit()</code> 与 <code>withdraw()</code> 的合法性校验。`
    },
    {
      id: "lec-15-4",
      sourceEn: "Section 15.3 — Polymorphism Walkthrough: Shape, Circle, and Rectangle",
      sourceZh: "15.3 节多态综合演练 —— 抽象基类 Shape 与派生类 Circle、Rectangle 的动态绑定",
      questionEn: String.raw`<p>Extend the <code>Shape</code> hierarchy from Section 15.3 by adding a second derived class <code>Rectangle</code> (with private <code>width</code> and <code>height</code>) that overrides <code>area()</code>. In <code>main()</code>, store pointers to both a <code>Circle(2.0)</code> and a <code>Rectangle(3.0, 4.0)</code> in an array <code>Shape *shapes[2]</code>, loop through the array to print each area polymorphically, and clean up memory.</p>`,
      questionZh: String.raw`<p>扩展 15.3 节的 <code>Shape</code> 继承体系：新增派生类 <code>Rectangle</code>（含私有成员 <code>width</code> 和 <code>height</code>）并重写 <code>area()</code>。在 <code>main()</code> 中定义基类指针数组 <code>Shape *shapes[2]</code>，分别指向堆上的 <code>Circle(2.0)</code> 与 <code>Rectangle(3.0, 4.0)</code>，用同一个循环多态打印各自的面积并安全释放内存。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;

class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() {}
};

class Circle : public Shape {
    double r;
public:
    Circle(double r_) : r(r_) {}
    double area() const override { return 3.14159 * r * r; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w_, double h_) : w(w_), h(h_) {}
    double area() const override { return w * h; }
};

int main() {
    Shape *shapes[2];
    shapes[0] = new Circle(2.0);
    shapes[1] = new Rectangle(3.0, 4.0);

    for (int i = 0; i &lt; 2; i++) {
        std::cout &lt;&lt; "Shape " &lt;&lt; i &lt;&lt; " area = " &lt;&lt; shapes[i]-&gt;area() &lt;&lt; "\n";
        delete shapes[i];
    }
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;

class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() {}
};

class Circle : public Shape {
    double r;
public:
    Circle(double r_) : r(r_) {}
    double area() const override { return 3.14159 * r * r; }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w_, double h_) : w(w_), h(h_) {}
    double area() const override { return w * h; }
};

int main() {
    Shape *shapes[2];
    shapes[0] = new Circle(2.0);
    shapes[1] = new Rectangle(3.0, 4.0);

    for (int i = 0; i &lt; 2; i++) {
        std::cout &lt;&lt; "Shape " &lt;&lt; i &lt;&lt; " area = " &lt;&lt; shapes[i]-&gt;area() &lt;&lt; "\n";
        delete shapes[i];
    }
    return 0;
}</pre>`,
      keyPointEn: String.raw`Notice that the loop <code>shapes[i]-&gt;area()</code> doesn't need an <code>if-else</code> or <code>switch</code> to check what kind of shape <code>shapes[i]</code> is—virtual dispatch automatically invokes <code>Circle::area()</code> for <code>i=0</code> (printing <code>12.5664</code>) and <code>Rectangle::area()</code> for <code>i=1</code> (printing <code>12</code>)!`,
      keyPointZh: String.raw`体会多态的精髓：循环中的 <code>shapes[i]-&gt;area()</code> 根本不需要写任何 <code>if-else</code> 或 <code>switch</code> 去判断当前图形是圆还是矩形——虚函数表（vtable）动态绑定会在运行时自动对 <code>i=0</code> 调用 <code>Circle::area()</code>（输出 <code>12.5664</code>），对 <code>i=1</code> 调用 <code>Rectangle::area()</code>（输出 <code>12</code>）！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: C vs. C++ Syntax & I/O Stream Operators (cout << vs cin >>)",
      titleZh: "考法一：C 与 C++ 基础语法对比及 cout << / cin >> 流操作符辨析",
      freq: "★★★★★",
      descEn: String.raw`Questions test the direction of stream operators (<code>cout &lt;&lt;</code> insertion vs. <code>cin &gt;&gt;</code> extraction), what <code>std::endl</code> does (outputs <code>'\n'</code> and calls <code>flush()</code>), and common compiler errors from Bronson PPT Ch15 (omitting <code>#include &lt;iostream&gt;</code>, forgetting <code>using namespace std;</code> or <code>std::</code>, or forgetting the semicolon after a class definition).`,
      descZh: String.raw`必考基础题！重点区分流插入 <code>cout &lt;&lt;</code> 与流提取 <code>cin &gt;&gt;</code> 的箭头方向、<code>endl</code> 的双重作用（输出换行符 <code>'\n'</code> + 调用 <code>flush()</code> 刷新缓冲区），以及 PPT Ch15 列出的常见编译错误（漏写 <code>#include &lt;iostream&gt;</code>、漏写 <code>using namespace std;</code>、类定义右花括号后漏写分号等）。`
    },
    {
      titleEn: "Pattern 2: The Three Pillars of OOP & Access Control (private, protected, public)",
      titleZh: "考法二：面向对象三大特性（封装、继承、多态）与访问控制权限辨析",
      freq: "★★★★★",
      descEn: String.raw`Know the exact definitions of Class Construction/Encapsulation, Inheritance (Base vs. Derived class), and Polymorphism (<code>virtual</code> functions), plus the difference between <code>private</code> (only the class itself), <code>protected</code> (the class itself AND derived classes), and <code>public</code> (everyone), and that default access in <code>class</code> is <code>private</code> whereas in <code>struct</code> it is <code>public</code>.`,
      descZh: String.raw`熟练掌握 OOP 三大特性（类与封装、继承、多态）的准确定义，以及 <code>private</code>（仅本类可见）、<code>protected</code>（本类及派生类可见，外部不可见）、<code>public</code>（全部可见）的权限边界。牢记 <code>class</code> 默认权限是 <code>private</code>，而 <code>struct</code> 默认权限是 <code>public</code>。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch15-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 15.1 & PPT Ch15 — C++ Stream Input/Output Syntax",
      sourceTagZh: "15.1 节与 PPT Ch15 —— C++ 标准流输入输出语法辨析",
      questionEn: String.raw`<p>Assuming <code>#include &lt;iostream&gt;</code> and <code>using namespace std;</code> are present and <code>int x = 10;</code> is declared, which of the following C++ statements is syntactically <strong>valid</strong>?</p>
      <ol type="A">
        <li><code>cout &gt;&gt; "Value = " &gt;&gt; x &gt;&gt; endl;</code></li>
        <li><code>cin &lt;&lt; x;</code></li>
        <li><code>cout &lt;&lt; "Value = " &lt;&lt; x &lt;&lt; endl;</code></li>
        <li><code>cout &lt;&lt; "Value = ", x, endl;</code></li>
      </ol>`,
      questionZh: String.raw`<p>假设程序顶部已包含 <code>#include &lt;iostream&gt;</code> 和 <code>using namespace std;</code>，且已声明 <code>int x = 10;</code>。下列哪条 C++ 语句在语法上是<strong>完全正确</strong>的？</p>
      <ol type="A">
        <li><code>cout &gt;&gt; "Value = " &gt;&gt; x &gt;&gt; endl;</code></li>
        <li><code>cin &lt;&lt; x;</code></li>
        <li><code>cout &lt;&lt; "Value = " &lt;&lt; x &lt;&lt; endl;</code></li>
        <li><code>cout &lt;&lt; "Value = ", x, endl;</code></li>
      </ol>`,
      hintEn: String.raw`<code>cout</code> uses the stream insertion operator <code>&lt;&lt;</code> between every individual item, while <code>cin</code> uses <code>&gt;&gt;</code>.`,
      hintZh: String.raw`<code>cout</code> 使用流插入运算符 <code>&lt;&lt;</code> 分隔每一个输出项，而 <code>cin</code> 使用流提取运算符 <code>&gt;&gt;</code>。`,
      answerShortEn: String.raw`C: cout << "Value = " << x << endl;`,
      answerShortZh: String.raw`C：cout << "Value = " << x << endl;`,
      solutionEn: String.raw`<p><strong>C is correct.</strong> Display statements with <code>cout</code> separate each expression with the insertion operator <code>&lt;&lt;</code>, while <code>cin</code> uses the extraction operator <code>&gt;&gt;</code>.</p>`,
      solutionZh: String.raw`<p><strong>C 正确。</strong> <code>cout</code> 输出语句必须使用流插入运算符 <code>&lt;&lt;</code> 分隔各个输出表达式；<code>cin</code> 输入语句则使用流提取运算符 <code>&gt;&gt;</code>。</p>`
    },
    {
      id: "c-lang-ch15-q2",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 15.2 — Class vs. Struct Default Access & Access Specifiers",
      sourceTagZh: "15.2 节 —— class 默认访问权限与 private / protected / public 区别",
      questionEn: String.raw`<p>In C++, if you declare data members at the top of a <code>class</code> before writing any access specifier (<code>public:</code>, <code>private:</code>, or <code>protected:</code>), what is their access level by default, and which access specifier allows a <strong>derived class</strong> to access base-class members while still hiding them from outside code?</p>
      <ol type="A">
        <li>Default is <code>public</code>; derived classes need <code>private</code></li>
        <li>Default is <code>private</code>; derived classes can access <code>protected</code> (and <code>public</code>) members</li>
        <li>Default is <code>protected</code>; derived classes can access <code>private</code> members</li>
        <li>Default is <code>private</code>; derived classes can only access <code>public</code> members</li>
      </ol>`,
      questionZh: String.raw`<p>在 C++ 中，如果在 <code>class</code> 定义的开头没有写任何访问说明符，其成员的<strong>默认访问权限</strong>是什么？若希望基类的某个成员对外部代码隐藏，但允许其<strong>派生类（子类）</strong>直接访问，应使用哪个访问说明符？</p>
      <ol type="A">
        <li>默认为 <code>public</code>；对子类开放用 <code>private</code></li>
        <li>默认为 <code>private</code>；对子类开放且对外隐藏用 <code>protected</code></li>
        <li>默认为 <code>protected</code>；子类可直接访问基类的 <code>private</code> 成员</li>
        <li>默认为 <code>private</code>；子类只能访问基类的 <code>public</code> 成员</li>
      </ol>`,
      hintEn: String.raw`In C++, <code>class</code> defaults to <code>private</code> (whereas <code>struct</code> defaults to <code>public</code>).`,
      hintZh: String.raw`在 C++ 中，<code>class</code> 默认是 <code>private</code>（而 <code>struct</code> 默认是 <code>public</code>）；专供继承体系内部（子类）访问的权限是 <code>protected</code>。`,
      answerShortEn: String.raw`B: Default for class is private; protected allows derived-class access while hiding from outside code.`,
      answerShortZh: String.raw`B：class 默认是 private；protected 允许派生类访问同时对外部隐藏。`,
      solutionEn: String.raw`<p><strong>B is correct.</strong> Members of a <code>class</code> are <code>private</code> by default until an access specifier appears. A <code>protected</code> member is inaccessible to outside callers (like <code>private</code>), but is directly accessible inside derived classes.</p>`,
      solutionZh: String.raw`<p><strong>B 正确。</strong> <code>class</code> 的成员默认访问权限为 <code>private</code>（本类私有，连子类也不可直接访问）；<code>protected</code>（保护成员）对类外部隐藏，但允许派生类成员函数直接访问。</p>`
    },
    {
      id: "c-lang-ch15-q3",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Sections 15.1–15.3 — C++ Core Concepts True/False",
      sourceTagZh: "15.1–15.3 节 —— C++ 核心概念正误辨析",
      questionEn: String.raw`<p>Determine whether each of the following statements about C++ is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>According to Bronson PPT Ch15, the three required features of an Object-Oriented language are class construction, inheritance, and polymorphism.</li>
        <li>In C++, <code>std::endl</code> is equivalent to outputting <code>'\n'</code> followed by a stream <code>flush()</code> call.</li>
        <li>A class containing a pure virtual function such as <code>virtual double area() const = 0;</code> can be instantiated directly in <code>main()</code> as <code>Shape s;</code>.</li>
        <li>A destructor in C++ has the same name as the class prefixed with <code>~</code>, takes no arguments, and can be overloaded with multiple parameter lists.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 C++ 的四个命题的<strong>真假（True / False）</strong>并说明理由：</p>
      <ol>
        <li>根据教材 PPT 第 15 章，面向对象语言必须具备的三大特性是：类的构造（Class construction）、继承（Inheritance）与多态（Polymorphism）。</li>
        <li>在 C++ 中，<code>std::endl</code> 等价于输出换行符 <code>'\n'</code> 并调用一次 <code>flush()</code> 刷新输出流。</li>
        <li>包含纯虚函数（如 <code>virtual double area() const = 0;</code>）的类可以直接在 <code>main()</code> 中定义对象实例 <code>Shape s;</code>。</li>
        <li>C++ 析构函数的名称为在类名前加 <code>~</code>，它不接收任何参数，但可以像构造函数一样重载出多个不同参数的版本。</li>
      </ol>`,
      hintEn: String.raw`Can an abstract class be instantiated directly? And if a destructor takes no parameters, can it be overloaded?`,
      hintZh: String.raw`含纯虚函数的抽象类能直接实例化对象吗？析构函数既然规定无参数，能不能被重载？`,
      answerShortEn: String.raw`1: True, 2: True, 3: False, 4: False`,
      answerShortZh: String.raw`1：真（True），2：真（True），3：假（False），4：假（False）`,
      solutionEn: String.raw`<ol>
        <li><strong>True:</strong> Directly stated in Bronson PPT Ch15 ("Three features are required for an OO language: Class construction, Inheritance, Polymorphism").</li>
        <li><strong>True:</strong> Directly stated in PPT Ch15 Slide Note ("Equivalent to C's newline sequence <code>'\n'</code> followed by a <code>flush()</code> function call").</li>
        <li><strong>False:</strong> A class with one or more pure virtual functions (<code>= 0</code>) is an <strong>abstract class</strong> and cannot be instantiated directly.</li>
        <li><strong>False:</strong> Because a destructor <code>~ClassName()</code> never takes any parameters, a class can have <strong>at most one</strong> destructor (it cannot be overloaded, unlike constructors).</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>True（真）：</strong> 教材 PPT Ch15 原文明确列出面向对象语言的三大必备特性：类的构造、继承与多态。</li>
        <li><strong>True（真）：</strong> PPT Ch15 幻灯片注释明确指出 <code>endl</code> 等价于输出 <code>'\n'</code> 加一次 <code>flush()</code> 调用。</li>
        <li><strong>False（假）：</strong> 含有纯虚函数（<code>= 0</code>）的类是<strong>抽象类（Abstract Class）</strong>，不能直接实例化对象，只能通过重写了纯虚函数的派生类来创建对象。</li>
        <li><strong>False（假）：</strong> 构造函数可以重载，但析构函数 <code>~ClassName()</code> 严格规定无参数、无返回值，因此每个类<strong>最多只能有一个</strong>析构函数，绝不能重载！</li>
      </ol>`
    },
    {
      id: "c-lang-ch15-q4",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 15.2 & 15.3 — Constructor, Virtual Function & Destructor Execution Order Trace",
      sourceTagZh: "15.2–15.3 节 —— 构造、虚函数调用与析构执行顺序追踪",
      questionEn: String.raw`<p>What is the exact output printed by the following C++ program?</p>
      <pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()          { cout &lt;&lt; "B+ "; }
    virtual void f(){ cout &lt;&lt; "Bf "; }
    virtual ~Base() { cout &lt;&lt; "B- "; }
};

class Derived : public Base {
public:
    Derived()           { cout &lt;&lt; "D+ "; }
    void f() override   { cout &lt;&lt; "Df "; }
    ~Derived() override { cout &lt;&lt; "D- "; }
};

int main() {
    Base *p = new Derived();
    p-&gt;f();
    delete p;
    return 0;
}</pre>`,
      questionZh: String.raw`<p>运行以下 C++ 程序，控制台打印的精确输出序列是什么？</p>
      <pre class="code-snippet">#include &lt;iostream&gt;
using namespace std;

class Base {
public:
    Base()          { cout &lt;&lt; "B+ "; }
    virtual void f(){ cout &lt;&lt; "Bf "; }
    virtual ~Base() { cout &lt;&lt; "B- "; }
};

class Derived : public Base {
public:
    Derived()           { cout &lt;&lt; "D+ "; }
    void f() override   { cout &lt;&lt; "Df "; }
    ~Derived() override { cout &lt;&lt; "D- "; }
};

int main() {
    Base *p = new Derived();
    p-&gt;f();
    delete p;
    return 0;
}</pre>`,
      hintEn: String.raw`When constructing a derived object, the base constructor runs first (<code>B+</code> then <code>D+</code>). When destroying it via a virtual destructor, the derived destructor runs first (<code>D-</code> then <code>B-</code>)!`,
      hintZh: String.raw`牢记口诀：“构造先父后子（B+ 后 D+），析构先子后父（D- 后 B-）”！而 <code>p-&gt;f()</code> 因 <code>f()</code> 是虚函数，动态绑定调用子类的 <code>Df</code>。`,
      answerShortEn: String.raw`B+ D+ Df D- B-`,
      answerShortZh: String.raw`B+ D+ Df D- B-`,
      solutionEn: String.raw`<ol>
        <li><code>new Derived()</code> first runs the base-class constructor <code>Base()</code> (prints <code>B+ </code>) and then the derived-class constructor <code>Derived()</code> (prints <code>D+ </code>).</li>
        <li><code>p-&gt;f()</code> dynamically dispatches to <code>Derived::f()</code> because <code>f()</code> is <code>virtual</code> (prints <code>Df </code>).</li>
        <li><code>delete p</code> invokes <code>~Derived()</code> first (prints <code>D- </code>) and then <code>~Base()</code> (prints <code>B- </code>) in reverse order of construction because <code>~Base()</code> is <code>virtual</code>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><code>new Derived()</code> 创建派生类对象时，<strong>先调用基类构造函数</strong> <code>Base()</code>（打印 <code>B+ </code>），<strong>再调用派生类构造函数</strong> <code>Derived()</code>（打印 <code>D+ </code>）。</li>
        <li><code>p-&gt;f()</code> 由于 <code>f()</code> 是虚函数，通过动态绑定调用派生类的 <code>Derived::f()</code>（打印 <code>Df </code>）。</li>
        <li><code>delete p</code> 时，由于基类析构函数是 <code>virtual</code> 的，按与构造完全相反的顺序<strong>先调用派生类析构函数</strong> <code>~Derived()</code>（打印 <code>D- </code>），<strong>最后调用基类析构函数</strong> <code>~Base()</code>（打印 <code>B- </code>）。</li>
      </ol>`
    },
    {
      id: "c-lang-ch15-q5",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Section 15.2 Guiding Question — Why Pass Objects by const Reference (const T &)?",
      sourceTagZh: "15.2 节引导思考题 —— 为什么传递大对象时首选常引用（const T &）？",
      questionEn: String.raw`<p>In C++, why did the <code>Dog</code> constructor in Section 15.2 declare its parameter as <code>Dog(const std::string &amp;n)</code> (pass by <code>const</code> reference) rather than <code>Dog(std::string n)</code> (pass by value)?</p>
      <ol type="A">
        <li>Because C++ does not allow <code>std::string</code> objects to be passed by value.</li>
        <li>Because passing by <code>const &amp;</code> avoids making an expensive copy of the string while still guaranteeing the function cannot modify the caller's string.</li>
        <li>Because <code>const &amp;</code> allocates a new copy of the string on the heap via <code>malloc</code>.</li>
        <li>Because reference parameters can be set to <code>NULL</code> when no name is provided.</li>
      </ol>`,
      questionZh: String.raw`<p>在 15.2 节的 <code>Dog</code> 类中，为什么构造函数形参写为 <code>Dog(const std::string &amp;n)</code>（按常引用传递），而不是 <code>Dog(std::string n)</code>（按值传递）？</p>
      <ol type="A">
        <li>因为 C++ 语法禁止将 <code>std::string</code> 按值传递给函数。</li>
        <li>因为按常引用 <code>const &amp;</code> 传递既避免了拷贝整个字符串对象的额外内存与时间开销，又由编译器保证函数内部不会意外修改实参。</li>
        <li>因为 <code>const &amp;</code> 会在堆上用 <code>malloc</code> 自动复制一份新字符串。</li>
        <li>因为引用参数可以像指针一样传入 <code>NULL</code> 来代表空名字。</li>
      </ol>`,
      hintEn: String.raw`Think about the performance cost of copying a large object by value versus aliasing it read-only.`,
      hintZh: String.raw`对比“按值传递复制整个大对象”的性能开销与“只读别名引用”的安全性。`,
      answerShortEn: String.raw`B: Avoids copying the object while preventing modification of the caller's argument.`,
      answerShortZh: String.raw`B：既避免了拷贝大对象的开销，又防止函数修改调用者的实参。`,
      solutionEn: String.raw`<p><strong>B is correct.</strong> Passing by value (<code>std::string n</code>) constructs a full copy of the string buffer. Passing by reference (<code>&amp;n</code>) passes only an address under the hood (zero copy), and adding <code>const</code> ensures read-only safety and allows binding to temporary string literals like <code>Dog("Rex")</code>.</p>`,
      solutionZh: String.raw`<p><strong>B 正确。</strong> 按值传递会将整个字符串对象深拷贝一份；而使用常引用 <code>const std::string &amp;n</code> 底层仅传递地址（零拷贝开销），同时 <code>const</code> 既保证了不会修改原对象，又允许直接接收像 <code>Dog("Rex")</code> 这样的临时字面量参数。</p>`
    },
    {
      id: "c-lang-ch15-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 15.2 & 15.3 — Writing a Complete C++ Class with Constructor & Method",
      sourceTagZh: "15.2 节编程题 —— 编写含私有成员、构造函数与常成员函数的 C++ 类",
      questionEn: String.raw`<p>Write a complete C++ class <code>Counter</code> that encapsulates a <code>private</code> integer <code>count</code>:</p>
      <ul>
        <li>A constructor <code>Counter(int init = 0)</code> with a default argument of <code>0</code>.</li>
        <li>A public method <code>void increment()</code> that adds 1 to <code>count</code>.</li>
        <li>A public <code>const</code> method <code>int getValue() const</code> that returns <code>count</code>.</li>
      </ul>`,
      questionZh: String.raw`<p>编写一个完整的 C++ 计数器类 <code>Counter</code>，封装一个 <code>private</code> 整型成员 <code>count</code>：</p>
      <ul>
        <li>构造函数 <code>Counter(int init = 0)</code>（带默认参数 <code>0</code>，将 <code>count</code> 初始化为 <code>init</code>）。</li>
        <li>公有成员函数 <code>void increment()</code>（将 <code>count</code> 加 1）。</li>
        <li>公有常成员函数 <code>int getValue() const</code>（返回当前 <code>count</code> 的值）。</li>
      </ul>`,
      hintEn: String.raw`Don't forget the semicolon <code>};</code> at the end of the class definition!`,
      hintZh: String.raw`千万别忘记类定义右花括号后面的分号 <code>};</code>！`,
      answerShortEn: String.raw`class Counter { private: int count; public: Counter(int init = 0) : count(init) {} void increment() { ++count; } int getValue() const { return count; } };`,
      answerShortZh: String.raw`定义 class Counter，含私有 int count，公有构造 Counter(int init = 0)、increment() 与 getValue() const。`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;

class Counter {
private:
    int count;
public:
    Counter(int init = 0) : count(init) {}
    void increment() { ++count; }
    int getValue() const { return count; }
};

int main() {
    Counter c;          /* Uses default argument init = 0 */
    c.increment();
    c.increment();
    std::cout &lt;&lt; c.getValue() &lt;&lt; std::endl; /* Prints 2 */
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;iostream&gt;

class Counter {
private:
    int count;
public:
    Counter(int init = 0) : count(init) {}
    void increment() { ++count; }
    int getValue() const { return count; }
};

int main() {
    Counter c;          /* 使用默认参数 init = 0 初始化 */
    c.increment();
    c.increment();
    std::cout &lt;&lt; c.getValue() &lt;&lt; std::endl; /* 输出 2 */
    return 0;
}</pre>`
    }
  ]
};
