/* Course: c-lang | ch13.js — registered via CourseHub.data("c-lang") */
CourseHub.data("c-lang").ch13 = {
  id: "ch13",
  number: "Chapter 13",
  titleEn: "Dynamic Data Structures",
  titleZh: "第十三章：动态数据结构与堆内存管理",
  subtitleEn: "Dynamic memory allocation (malloc, calloc, realloc, free), self-referencing structures, singly linked lists, dynamic stacks (LIFO), and dynamic queues (FIFO).",
  subtitleZh: "动态内存分配（malloc、calloc、realloc、free）、自引用结构体、单向链表、动态栈（LIFO）与动态队列（FIFO）。",
  examWeight: "压轴核心（约 15–20 分，必考 malloc/free 内存管理、链表增删查改与栈/队列指针操作）",
  keyTakeaways: [
    {
      en: "Dynamic memory is allocated from the Heap at run time using &lt;stdlib.h&gt; functions: malloc(size) leaves memory uninitialized, calloc(count, size) zero-initializes memory, and free(ptr) releases it back to the heap.",
      zh: "动态内存通过 &lt;stdlib.h&gt; 在运行时从堆（Heap）中分配：malloc(size) 分配未初始化的字节块，calloc(count, size) 分配并将全部字节清零，free(ptr) 释放内存归还给堆。"
    },
    {
      en: "Always check if malloc/calloc/realloc returns NULL before dereferencing! When using realloc(ptr, new_size), assign the result to a temporary pointer first so the original block is not leaked if realloc fails.",
      zh: "解引用前必须检查 malloc/calloc/realloc 返回值是否为 NULL！使用 realloc(ptr, new_size) 时应先赋给临时指针，防止扩容失败返回 NULL 时丢失原内存块地址导致内存泄漏。"
    },
    {
      en: "A linked list consists of self-referencing structures (struct Node { DataType data; struct Node *next; }) terminated by a NULL sentinel. Insertion after a known node and deletion with its predecessor already known take O(1) time. Finding a node or its predecessor may take O(n).",
      zh: "链表由自引用结构体（含 struct Node *next 指针成员）串联而成，以 NULL 作为尾哨兵。在已知插入位置，或删除时已知前驱，修改链接可用 O(1) 时间；查找节点或前驱可能需要 O(n)。"
    },
    {
      en: "Stacks (LIFO: Last-In, First-Out) operate at a single top pointer via push() and pop(). Queues (FIFO: First-In, First-Out) insert at the rear (queueIn) via enqueue() and remove from the front (queueOut) via dequeue()/serve().",
      zh: "动态栈（LIFO 后进先出）仅在栈顶 top 指针处执行 push() 入栈和 pop() 出栈；动态队列（FIFO 先进先出）在队尾 rear（queueIn）执行 enqueue() 入队，在队头 front（queueOut）执行 dequeue()/serve() 出队。"
    }
  ],
  sections: [
    {
      id: "13.1",
      titleEn: "13.1 Dynamic Memory Allocation: malloc, calloc, and free",
      titleZh: "13.1 动态内存分配：malloc、calloc 与 free",
      intuition: {
        en: String.raw`<p>Up to Chapter 12, every variable, array, and structure had a <strong>fixed size determined at compile time</strong> (allocated on the <em>Stack</em> or in static storage). If you declared <code>int arr[1000];</code>, you wasted memory when storing 10 items and crashed when storing 1001 items.</p>
        <p><strong>Dynamic Memory Allocation (Run-Time Allocation)</strong> lets your program request exact amounts of memory from the computer's <strong>Heap</strong> while the program is running, and return that memory via <code>free()</code> when it is no longer needed.</p>`,
        zh: String.raw`<p>在前十二章中，所有变量、数组和结构体的大小都在<strong>编译期固定</strong>（分配在<strong>栈区 Stack</strong> 或静态存储区）。如果声明 <code>int arr[1000];</code>，只存 10 个数会浪费空间，存 1001 个数则会越界崩溃。</p>
        <p><strong>动态内存分配（运行时分配，Run-Time Allocation）</strong>允许程序在运行期间按需向操作系统的<strong>堆区（Heap）</strong>申请任意大小的内存块，并在使用完毕后通过 <code>free()</code> 手动归还。每一个成功的 <code>malloc</code>/<code>calloc</code> 都必须与唯一一次 <code>free</code> 成对出现！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 13.1 — Heap vs. Stack & <stdlib.h> Allocation Functions",
          labelZh: "核心概念 13.1 —— 堆区与栈区对比及 <stdlib.h> 内存管理函数",
          contentEn: String.raw`<p>All four dynamic memory management functions are declared in <code>&lt;stdlib.h&gt;</code>:</p>
          <table class="course-table">
            <thead>
              <tr><th>Function Prototype</th><th>Behavior &amp; Initialization</th><th>Return Value</th></tr>
            </thead>
            <tbody>
              <tr><td><code>void *malloc(size_t size)</code></td><td>Reserves <code>size</code> contiguous bytes on the heap. Contents are <strong>uninitialized (garbage)</strong>.</td><td>Pointer to first byte, or <code>NULL</code> if allocation fails.</td></tr>
              <tr><td><code>void *calloc(size_t n, size_t size)</code></td><td>Reserves space for an array of <code>n</code> elements each of <code>size</code> bytes, and <strong>initializes all bytes to 0</strong> (integer zero and character <code>'\0'</code>; all-bits-zero is not a portable null pointer or floating zero).</td><td>Pointer to first byte, or <code>NULL</code> if allocation fails.</td></tr>
              <tr><td><code>void *realloc(void *ptr, size_t new_size)</code></td><td>Resizes the block pointed to by <code>ptr</code> to <code>new_size</code> bytes, preserving existing data up to <code>min(old_size, new_size)</code>.</td><td>Pointer to (possibly moved) block, or <code>NULL</code> on failure.</td></tr>
              <tr><td><code>void free(void *ptr)</code></td><td>Deallocates a block previously returned by <code>malloc</code>, <code>calloc</code>, or <code>realloc</code>. If <code>ptr == NULL</code>, does nothing.</td><td><code>void</code> (none).</td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int n = 5;
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) {
        perror("malloc failed");
        return 1;
    }
    for (int i = 0; i &lt; n; i++) a[i] = i * i;
    for (int i = 0; i &lt; n; i++) printf("%d ", a[i]);
    free(a);
    a = NULL; /* Good practice: prevent dangling pointer */
    return 0;
}</pre>`,
          contentZh: String.raw`<p>四个标准动态内存分配函数均声明在头文件 <code>&lt;stdlib.h&gt;</code> 中：</p>
          <table class="course-table">
            <thead>
              <tr><th>函数原型</th><th>功能与初始化行为</th><th>返回值</th></tr>
            </thead>
            <tbody>
              <tr><td><code>void *malloc(size_t size)</code></td><td>在堆上分配 <code>size</code> 个连续字节。内存中是<strong>未初始化的垃圾值</strong>。</td><td>指向首字节的通用指针 <code>void *</code>；失败返回 <code>NULL</code>。</td></tr>
              <tr><td><code>void *calloc(size_t n, size_t size)</code></td><td>在堆上为 <code>n</code> 个元素（每个占 <code>size</code> 字节）分配连续空间，并<strong>自动将所有位初始化为 0</strong>（整数类型为 0；指针或浮点数的全零位表示依实现而定）。</td><td>指向首字节的 <code>void *</code>；失败返回 <code>NULL</code>。</td></tr>
              <tr><td><code>void *realloc(void *ptr, size_t new_size)</code></td><td>调整已有堆内存块 <code>ptr</code> 的大小为 <code>new_size</code> 字节，保留原有内容（可能会搬迁到新地址）。</td><td>指向新内存块的 <code>void *</code>；失败返回 <code>NULL</code>（原内存未释放）。</td></tr>
              <tr><td><code>void free(void *ptr)</code></td><td>释放由上述函数分配的堆内存。若传入 <code>NULL</code>，则不执行任何操作（安全无副作用）。</td><td>无返回值（<code>void</code>）。</td></tr>
            </tbody>
          </table>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int n = 5;
    int *a = (int *)malloc(n * sizeof(int));
    if (a == NULL) {
        perror("malloc failed");
        return 1;
    }
    for (int i = 0; i &lt; n; i++) a[i] = i * i;
    for (int i = 0; i &lt; n; i++) printf("%d ", a[i]);
    free(a);
    a = NULL; /* 良好习惯：置空指针，防止悬空指针 (Dangling Pointer) */
    return 0;
}</pre>`,
          noteEn: String.raw`In C (unlike C++), <code>void *</code> converts implicitly to any object pointer type, though Bronson's textbook explicitly casts it as <code>(struct OfficeInfo *)malloc(sizeof(struct OfficeInfo))</code>. Note that <code>malloc(0)</code> is implementation-defined: it may return either <code>NULL</code> or a unique non-null pointer that can safely be passed to <code>free()</code>.`,
          noteZh: String.raw`在标准 C 中，<code>void *</code> 可以隐式转换为任意对象指针，但 Bronson 教材习惯显式强转（在 C++ 中则必须强转）。思考题解答：<code>malloc(0)</code> 的行为由实现定义（可能返回 <code>NULL</code>，也可能返回一个不可解引用但可安全传给 <code>free()</code> 的非空指针），且 <code>free(NULL)</code> 在 ANSI C 中保证是安全的空操作。`
        },
        {
          type: "warning",
          labelEn: "Trap 13.1 — The Four Deadly Heap Bugs",
          labelZh: "经典陷阱 13.1 —— 动态内存的四大致命错误",
          contentEn: String.raw`<ol>
            <li><strong>Unchecked <code>NULL</code> Return:</strong> Dereferencing <code>ptr</code> immediately after <code>malloc()</code> without checking <code>if (ptr == NULL)</code> causes a segmentation fault when heap memory is exhausted.</li>
            <li><strong>Memory Leak (内存泄漏):</strong> Losing all pointers to a heap block without calling <code>free()</code> (e.g., reassigning <code>ptr = malloc(...)</code> or returning from a function without freeing). The leaked memory remains unavailable until the program terminates.</li>
            <li><strong>Use-After-Free / Dangling Pointer (悬空指针):</strong> Reading or writing <code>*ptr</code> after <code>free(ptr)</code> has been called. Always set <code>ptr = NULL;</code> after freeing!</li>
            <li><strong>Double Free &amp; Invalid Free (重复释放与非法释放):</strong> Calling <code>free(ptr)</code> twice on the same address, or calling <code>free(&amp;localVar)</code> on a stack variable or <code>free(ptr + 2)</code> on an interior pointer, corrupts the heap allocator metadata.</li>
          </ol>`,
          contentZh: String.raw`<ol>
            <li><strong>未检查 <code>NULL</code> 返回值：</strong> 分配失败时 <code>malloc</code> 返回 <code>NULL</code>，若不检查直接解引用 <code>*ptr = 10;</code> 会立即触发段错误（Segmentation Fault）。</li>
            <li><strong>内存泄漏（Memory Leak）：</strong> 申请的堆内存不再使用却忘记 <code>free()</code>，或者直接把指针指向别处（如 <code>p = malloc(10); p = malloc(20);</code> 导致第一块地址永久丢失）。</li>
            <li><strong>悬空指针与释放后使用（Dangling Pointer / Use-After-Free）：</strong> 调用 <code>free(p)</code> 后，指针变量 <code>p</code> 本身仍保存着旧地址！若继续访问 <code>*p</code> 会导致未定义行为。释放后应立即写 <code>p = NULL;</code>。</li>
            <li><strong>重复释放与非堆内存释放（Double Free / Invalid Free）：</strong> 对同一块内存连续 <code>free(p)</code> 两次，或对栈上局部变量 <code>int x; free(&amp;x);</code>、偏移后的指针 <code>free(p + 1)</code> 调用 <code>free</code>，会直接破坏堆管理器链表结构。</li>
          </ol>`
        }
      ]
    },
    {
      id: "13.2",
      titleEn: "13.2 realloc() — Growing and Shrinking a Buffer",
      titleZh: "13.2 realloc() —— 动态数组的扩容与缩容",
      intuition: {
        en: String.raw`<p>What if you don't even know at run time how many inputs the user will type until they hit EOF? You start with a small heap buffer (say capacity <code>cap = 2</code>) and call <code>realloc()</code> whenever the buffer fills up.</p>
        <p><strong>Why double the capacity (<code>cap *= 2</code>) instead of adding 1 (<code>cap += 1</code>)?</strong> Because <code>realloc()</code> may have to allocate a brand-new block, copy all $n$ existing elements over, and free the old block. Growing by $+1$ each time copies $1 + 2 + 3 + \dots + n = O(n^2)$ elements total. Doubling capacity copies $1 + 2 + 4 + \dots + n < 2n = O(n)$ elements total, achieving <strong>amortized $O(1)$ time per append</strong>!</p>`,
        zh: String.raw`<p>如果连运行时事先都不知道用户会输入多少个数据（比如一直读到 EOF 为止），该怎么办？我们可以先分配一个小容量缓冲区（如 <code>cap = 2</code>），每当塞满时调用 <code>realloc()</code> 动态扩容。</p>
        <p><strong>为什么每次要把容量翻倍（<code>cap *= 2</code>）而不是只加 1（<code>cap += 1</code>）？</strong> 因为当原内存块后面没有足够连续空闲空间时，<code>realloc()</code> 必须在堆的另一处开辟新空间、把原有 $n$ 个元素逐一拷贝过去，并自动释放旧空间。如果每次只 $+1$，插入 $n$ 个元素累计拷贝次数高达 $1 + 2 + \dots + n = O(n^2)$；而<strong>容量翻倍策略</strong>累计拷贝仅 $1 + 2 + 4 + \dots + n < 2n = O(n)$ 次，平摊到每次插入是<strong>均摊 $O(1)$ 时间复杂度</strong>！</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 13.2 — Safe realloc() Idiom & Edge Cases",
          labelZh: "核心概念 13.2 —— 安全调用 realloc() 的标准范式与边界情形",
          contentEn: String.raw`<p><strong>Scope of this rule:</strong> <code>new_size&gt;0</code>. Handle a zero requested size explicitly with <code>free</code>; zero-size realloc has standard-version-dependent rules.</p><p>When <code>realloc(ptr, new_size)</code> succeeds, it returns a pointer to the resized block (which may be at the <em>same</em> address or a <em>brand-new</em> address; if moved, the old block is automatically freed). Therefore, <strong>any old pointers into the buffer become invalid dangling pointers</strong>!</p>
          <p>When <code>realloc(ptr, new_size)</code> <strong>fails</strong>, it returns <code>NULL</code> and <strong>leaves the original block <code>ptr</code> untouched and still allocated</strong>. Never write <code>a = realloc(a, new_size);</code> directly in production code—if it returns <code>NULL</code>, you overwrite <code>a</code> and leak the original buffer! Use a temporary pointer:</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int cap = 2, len = 0;
    int *a = (int *)malloc(cap * sizeof(int));
    if (!a) return 1;

    for (int v = 1; v &lt;= 10; v++) {
        if (len == cap) {
            cap *= 2;
            int *tmp = (int *)realloc(a, cap * sizeof(int));
            if (tmp == NULL) {
                free(a); /* Original block is still valid; free it before exiting! */
                return 1;
            }
            a = tmp;
        }
        a[len++] = v;
    }

    for (int i = 0; i &lt; len; i++) printf("%d ", a[i]);
    free(a);
    return 0;
}</pre>`,
          contentZh: String.raw`<p><strong>本节前提：</strong><code>new_size&gt;0</code>。大小为零时请显式 free；零大小 realloc 的规则随 C 标准版本不同。</p><p>当 <code>realloc(ptr, new_size)</code> 成功时，若原地后续空间充足则直接扩展并返回原地址；若不足则搬迁到新地址并<strong>自动释放旧块</strong>（因此所有指向原缓冲区内部的旧指针都会失效！）。</p>
          <p>当 <code>realloc(ptr, new_size)</code> <strong>失败</strong>时，它返回 <code>NULL</code>，但<strong>原有的内存块 <code>ptr</code> 不会被释放，数据依然完好</strong>！因此切忌直接写 <code>a = realloc(a, new_size);</code>（一旦返回 <code>NULL</code> 会把原指针 <code>a</code> 覆盖掉，造成原内存块泄漏）。标准安全写法是使用临时指针 <code>tmp</code>：</p>
          <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int cap = 2, len = 0;
    int *a = (int *)malloc(cap * sizeof(int));
    if (!a) return 1;

    for (int v = 1; v &lt;= 10; v++) {
        if (len == cap) {
            cap *= 2;
            int *tmp = (int *)realloc(a, cap * sizeof(int));
            if (tmp == NULL) {
                free(a); /* 扩容失败时原内存 a 仍在，必须先释放再退出！ */
                return 1;
            }
            a = tmp;
        }
        a[len++] = v;
    }

    for (int i = 0; i &lt; len; i++) printf("%d ", a[i]);
    free(a);
    return 0;
}</pre>`,
          noteEn: String.raw`Special rules of <code>realloc(ptr, new_size)</code>: If <code>ptr == NULL</code>, <code>realloc(NULL, n)</code> behaves identically to <code>malloc(n)</code> (super convenient when initializing a dynamic array pointer to <code>NULL</code>!).`,
          noteZh: String.raw`<code>realloc</code> 的特殊规定：当第一个参数为 <code>NULL</code> 时，<code>realloc(NULL, n)</code> 完全等价于 <code>malloc(n)</code>！因此在动态数组结构体初始化 <code>data = NULL, cap = 0</code> 后，第一次扩容直接调 <code>realloc(a-&gt;data, new_cap * sizeof(int))</code> 即可，无需区分首次分配与后续扩容。`
        }
      ]
    },
    {
      id: "13.3",
      titleEn: "13.3 Self-Referencing Structures & Singly Linked Lists",
      titleZh: "13.3 自引用结构体与单向链表（Singly Linked Lists）",
      intuition: {
        en: String.raw`<p>Inserting or deleting an item in the middle of an array of $n$ structures forces you to shift $O(n)$ elements in memory. A <strong>linked list</strong> solves this by storing each item in an independent node on the heap, where each node holds a pointer (the "link") to the next node in logical order.</p>
        <p>Think of a linked list as a treasure hunt: the <code>head</code> pointer gives you the address of the first clue; inside that clue is the data plus the address of the second clue, and so on, until the final clue contains <code>NULL</code> (the end-of-list sentinel).</p>`,
        zh: String.raw`<p>在长度为 $n$ 的结构体数组中间插入或删除一个元素，必须搬移后续 $O(n)$ 个元素。<strong>链表（Linked List）</strong>彻底消除了搬移开销：每个节点独立分配在堆上，节点内部除了存储数据成员外，还包含一个指向逻辑上“下一个节点”的指针成员。</p>
        <p>把链表想象成一场寻宝游戏：头指针 <code>head</code> 记录第一个宝盒的地址；打开第一个宝盒，里面既有宝藏（<code>data</code>），又写着第二个宝盒的地址（<code>next</code>）……直到最后一个宝盒的 <code>next</code> 写着 <code>NULL</code>（尾哨兵，代表寻宝结束）。</p>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 13.3 — Self-Referencing Structures & List Traversal",
          labelZh: "核心概念 13.3 —— 自引用结构体定义与链表遍历、销毁",
          contentEn: String.raw`<p>A <strong>self-referencing structure</strong> is a structure that contains a pointer member pointing to a structure of its <em>own</em> tag type (note: a structure cannot contain an <em>instance</em> of itself, which would have infinite size, but it can contain a <em>pointer</em> of fixed size 4 or 8 bytes to itself):</p>
          <pre class="code-snippet">typedef struct Node {
    int          data;
    struct Node *next; /* Pointer to the next Node in the list */
} Node;</pre>
          <p>Notice the precedence rule from PPT Ch13: if <code>t1</code> is a structure whose member <code>nextaddr</code> points to another structure with member <code>name</code>, then <code>t1.nextaddr-&gt;name</code> is evaluated as <code>(t1.nextaddr)-&gt;name</code>, which is equivalent to <code>(*t1.nextaddr).name</code>.</p>
          <p><strong>Prepending to head ($O(1)$), Traversing ($O(n)$), and Freeing ($O(n)$):</strong></p>
          <pre class="code-snippet">void pushFront(Node **headRef, int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = *headRef; /* Step 1: Point new node to current first node */
    *headRef = n;       /* Step 2: Update head pointer to new node      */
}

void printList(const Node *head) {
    for (const Node *p = head; p != NULL; p = p-&gt;next)
        printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

void freeList(Node **headRef) {
    Node *cur = *headRef;
    while (cur != NULL) {
        Node *nextNode = cur-&gt;next; /* Save next address BEFORE freeing! */
        free(cur);
        cur = nextNode;
    }
    *headRef = NULL;
}</pre>`,
          contentZh: String.raw`<p><strong>自引用结构体（Self-Referencing Structure）</strong>是指包含一个指向自身同类型结构体的<strong>指针成员</strong>的结构体（注意：结构体内部绝不能直接包含自身类型的普通变量成员，否则大小无穷大无法编译；但指针大小固定为 4 或 8 字节）：</p>
          <pre class="code-snippet">typedef struct Node {
    int          data;
    struct Node *next; /* 必须使用 struct Node *，因为 typedef 别名 Node 在右花括号后才生效 */
} Node;</pre>
          <p>PPT 重点优先级提醒：若结构体变量 <code>t1</code> 的指针成员 <code>nextaddr</code> 指向下一个结构体，则表达式 <code>t1.nextaddr-&gt;name</code> 等价于 <code>(t1.nextaddr)-&gt;name</code> 或 <code>(*t1.nextaddr).name</code>。</p>
          <p><strong>头插法（$O(1)$）、遍历打印（$O(n)$）与整表安全释放（$O(n)$）：</strong></p>
          <pre class="code-snippet">void pushFront(Node **headRef, int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = *headRef; /* 第一步：新节点的 next 先接上原来的首节点 */
    *headRef = n;       /* 第二步：更新头指针指向新节点（顺序绝不能反！） */
}

void printList(const Node *head) {
    for (const Node *p = head; p != NULL; p = p-&gt;next)
        printf("%d -&gt; ", p-&gt;data);
    printf("NULL\n");
}

void freeList(Node **headRef) {
    Node *cur = *headRef;
    while (cur != NULL) {
        Node *nextNode = cur-&gt;next; /* 铁律：free(cur) 之前必须先保存 cur-&gt;next！ */
        free(cur);
        cur = nextNode;
    }
    *headRef = NULL;
}</pre>`
        },
        {
          type: "theorem",
          labelEn: "Concept 13.4 — Ordered Linked List INSERT & DELETE (Bronson Dynamically Linked Lists)",
          labelZh: "核心概念 13.4 —— 有序链表的插入（INSERT）与按值删除（DELETE）",
          contentEn: String.raw`<p>In Bronson's <em>Dynamically Linked Lists</em> (e.g., maintaining names in alphabetical order: <code>Arnold -&gt; Binstock -&gt; Carter -&gt; Duberry</code>), we can insert or delete a node anywhere in the list by tracking the prior node:</p>
          <ul>
            <li><strong>Sorted <code>INSERT</code> Algorithm:</strong>
              <ol>
                <li>Allocate a new node <code>x</code> and fill its key/data.</li>
                <li><strong>Case 1 (Empty list or new key &lt; first node's key):</strong> Set <code>x-&gt;next = head; head = x;</code>.</li>
                <li><strong>Case 2 (Middle or end of list):</strong> Walk pointer <code>cur</code> while <code>cur-&gt;next != NULL &amp;&amp; cur-&gt;next-&gt;key &lt; x-&gt;key</code>. Then splice <code>x</code> in via:
                <br><code>x-&gt;next = cur-&gt;next;</code> (copy prior structure's address member into new node)
                <br><code>cur-&gt;next = x;</code> (set prior structure's address member to new node).</li>
              </ol>
            </li>
            <li><strong>By-Value <code>DELETE</code> Algorithm (Two-Pointer <code>prev</code> / <code>cur</code> Trick):</strong>
              <ol>
                <li>Initialize <code>Node *cur = head, *prev = NULL;</code> and walk until <code>cur == NULL</code> or <code>cur-&gt;key == target</code>.</li>
                <li>If not found (<code>cur == NULL</code>), return.</li>
                <li>If <code>prev == NULL</code> (deleting the first node), set <code>head = cur-&gt;next;</code>; otherwise bypass <code>cur</code> via <code>prev-&gt;next = cur-&gt;next;</code>.</li>
                <li>Call <code>free(cur);</code> to avoid a memory leak!</li>
              </ol>
            </li>
          </ul>`,
          contentZh: String.raw`<p>在需要保持元素有序的动态链表中（例如 PPT 13.5 节按字母序维护姓名：依次输入 <code>Binstock, Arnold, Duberry, Carter</code>，链表自动维护为 <code>Arnold -&gt; Binstock -&gt; Carter -&gt; Duberry</code>），任意位置的插入与删除步骤如下：</p>
          <ul>
            <li><strong>有序插入 <code>INSERT</code> 算法（线性定位 + 指针缝合）：</strong>
              <ol>
                <li>动态分配新节点 <code>x</code> 并填入数据。</li>
                <li><strong>情形 1（空表，或新节点键值小于首节点键值）：</strong> 新节点成为新的首节点：<code>x-&gt;next = head; head = x;</code>。</li>
                <li><strong>情形 2（插入在链表中间或末尾）：</strong> 从头开始向后定位前驱节点 <code>cur</code>，当 <code>cur-&gt;next != NULL</code> 且 <code>cur-&gt;next</code> 的键值仍小于新节点时继续前进。定位完成后执行<strong>两步指针缝合（顺序不可颠倒！）</strong>：
                <br>① <code>x-&gt;next = cur-&gt;next;</code>（先让新节点接管后继链表）
                <br>② <code>cur-&gt;next = x;</code>（再让前驱节点指向新节点）。</li>
              </ol>
            </li>
            <li><strong>按值删除 <code>DELETE</code> 算法（前后双指针 <code>prev</code> / <code>cur</code> 法）：</strong>
              <ol>
                <li>设 <code>Node *cur = head, *prev = NULL;</code>，当 <code>cur != NULL</code> 且未匹配目标值时，令 <code>prev = cur; cur = cur-&gt;next;</code>。</li>
                <li>若 <code>cur == NULL</code> 说明未找到；若找到，判断是否为首节点：若 <code>prev == NULL</code> 则更新 <code>head = cur-&gt;next;</code>，否则跨过当前节点 <code>prev-&gt;next = cur-&gt;next;</code>。</li>
                <li>最后调用 <code>free(cur);</code> 释放被删节点内存。</li>
              </ol>
            </li>
          </ul>`,
          noteEn: String.raw`Why would you ever use a <strong>doubly-linked list</strong> (where each node has both <code>next</code> and <code>prev</code> pointers)? A doubly-linked list uses extra memory for the second pointer, but allows bidirectional traversal and $O(1)$ deletion of a node given only a pointer to that node itself (without searching from <code>head</code> to find <code>prev</code>).`,
          noteZh: String.raw`思考题解答：什么时候值得付出额外内存使用<strong>双向链表（Doubly-Linked List，含 <code>prev</code> 和 <code>next</code> 两个指针）</strong>？当需要从尾到头逆序遍历，或者在已知某节点指针 <code>p</code> 时需要 $O(1)$ 直接删除它（无需从头遍历寻找前驱节点 <code>prev</code>）时，双向链表极具优势。`
        }
      ]
    },
    {
      id: "13.4",
      titleEn: "13.4 Dynamic Stacks (LIFO) & Dynamic Queues (FIFO)",
      titleZh: "13.4 动态栈（LIFO）与动态队列（FIFO）及常见错误",
      intuition: {
        en: String.raw`<p>Stacks and queues are restricted linked lists where additions and removals only happen at the ends:</p>
        <ul>
          <li><strong>Stack = A stack of cafeteria trays (LIFO: Last-In, First-Out):</strong> You can only <code>push</code> a new tray onto the <code>top</code>, and <code>pop</code> the tray currently at the <code>top</code>. Entering <code>Jane -&gt; Bill -&gt; Jim</code> and popping them all outputs <code>Jim, Bill, Jane</code> (reversed!). Used for function call stacks, undo history, and expression evaluation.</li>
          <li><strong>Queue = A checkout line at a store (FIFO: First-In, First-Out):</strong> New customers join at the back (<code>rear</code> / <code>queueIn</code> via <code>enqueue</code>), and the customer at the front (<code>front</code> / <code>queueOut</code>) is served first via <code>dequeue</code> / <code>serve</code>. Entering <code>Jane -&gt; Bill -&gt; Jim</code> outputs <code>Jane, Bill, Jim</code> (same order!). Used for I/O buffering, print spoolers, and breadth-first search.</li>
        </ul>`,
        zh: String.raw`<p>栈（Stack）和队列（Queue）是操作受限的线性表，只允许在端点处插入和删除：</p>
        <ul>
          <li><strong>栈（Stack）= 食堂里一摞盘子（LIFO：后进先出）：</strong> 只能在<strong>栈顶（<code>top</code>）</strong>放入新盘子（<code>push</code> 入栈）或取走最上面的盘子（<code>pop</code> 出栈）。依次输入 <code>Jane, Bill, Jim</code> 后全部出栈，输出顺序为 <code>Jim, Bill, Jane</code>（完全逆序！）。常用于函数调用栈、括号匹配、撤销（Undo）操作。</li>
          <li><strong>队列（Queue）= 超市收银台排队（FIFO：先进先出）：</strong> 新顾客只能排在<strong>队尾（<code>rear</code> / <code>queueIn</code>）</strong>（<code>enqueue</code> 入队），而收银员总是服务排在<strong>队头（<code>front</code> / <code>queueOut</code>）</strong>的顾客（<code>dequeue</code> / <code>serve</code> 出队）。依次输入 <code>Jane, Bill, Jim</code> 后全部出队，输出顺序仍为 <code>Jane, Bill, Jim</code>。常用于键盘输入缓冲区、打印任务队列与广度优先搜索（BFS）。</li>
        </ul>`
      },
      concepts: [
        {
          type: "definition",
          labelEn: "Concept 13.5 — Linked Stack Implementation (top, push, pop)",
          labelZh: "核心概念 13.5 —— 链式栈的实现（top、push 与 pop）",
          contentEn: String.raw`<p>A dynamic stack needs only a single pointer <code>top</code> (initialized to <code>NULL</code>):</p>
          <ul>
            <li><strong><code>push(val)</code>:</strong> (1) Allocate a new node; (2) Set <code>newNode-&gt;next = top</code>; (3) Fill data fields; (4) Update <code>top = newNode</code>.</li>
            <li><strong><code>pop()</code>:</strong> (1) Check that <code>top != NULL</code> (stack underflow check); (2) Copy data from <code>top</code> into a temporary variable and save <code>Node *temp = top</code>; (3) Advance <code>top = top-&gt;next</code>; (4) Call <code>free(temp)</code> and return the popped data.</li>
          </ul>
          <pre class="code-snippet">typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *top = NULL;

void push(int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = top;
    top = n;
}

int pop(void) {
    if (top == NULL) { printf("Stack Underflow!\n"); exit(1); }
    Node *temp = top;
    int val = temp-&gt;data;
    top = top-&gt;next;
    free(temp);
    return val;
}</pre>`,
          contentZh: String.raw`<p>链式栈只需维护一个栈顶指针 <code>top</code>（初始为 <code>NULL</code>，即空栈）：</p>
          <ul>
            <li><strong>入栈 <code>push(val)</code> 四步曲：</strong> ① 动态分配新节点；② 将当前 <code>top</code> 的地址存入新节点的 <code>next</code> 域；③ 填入数据域；④ 将 <code>top</code> 更新为新节点的地址。</li>
            <li><strong>出栈 <code>pop()</code> 四步曲：</strong> ① 检查栈是否为空（<code>top == NULL</code> 时为下溢 Underflow）；② 将栈顶节点数据拷入工作变量，并用临时指针 <code>temp = top</code> 记住栈顶节点；③ 将 <code>top</code> 移向下一节点 <code>top = top-&gt;next</code>；④ 调用 <code>free(temp)</code> 释放原栈顶节点并返回数据。</li>
          </ul>
          <pre class="code-snippet">typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *top = NULL;

void push(int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = top;
    top = n;
}

int pop(void) {
    if (top == NULL) { printf("Stack Underflow!\n"); exit(1); }
    Node *temp = top;
    int val = temp-&gt;data;
    top = top-&gt;next;
    free(temp);
    return val;
}</pre>`
        },
        {
          type: "definition",
          labelEn: "Concept 13.6 — Linked Queue Implementation (front/queueOut, rear/queueIn, enqueue, serve)",
          labelZh: "核心概念 13.6 —— 链式队列的实现（front/queueOut、rear/queueIn、enqueue 与 dequeue/serve）",
          contentEn: String.raw`<p>A dynamic queue maintains <strong>two pointers</strong>: <code>front</code> (Bronson's <code>queueOut</code>, pointing to the oldest item to be served next) and <code>rear</code> (Bronson's <code>queueIn</code>, pointing to the newest item at the back of the line), both initialized to <code>NULL</code>:</p>
          <pre class="code-snippet">Node *front = NULL, *rear = NULL;

void enqueue(int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = NULL;         /* New tail node always has next = NULL */
    if (front == NULL) {    /* Queue was empty: both front &amp; rear point to n */
        front = rear = n;
    } else {                /* Link old rear to n, then advance rear */
        rear-&gt;next = n;
        rear = n;
    }
}

int dequeue(void) {         /* Also called serve() in Bronson */
    if (front == NULL) { printf("Queue is Empty!\n"); exit(1); }
    Node *temp = front;
    int val = temp-&gt;data;
    front = front-&gt;next;
    if (front == NULL) {    /* Crucial: if last node was removed, reset rear! */
        rear = NULL;
    }
    free(temp);
    return val;
}</pre>`,
          contentZh: String.raw`<p>链式队列同时维护<strong>两个指针</strong>：队头指针 <code>front</code>（教材称 <code>queueOut</code>，指向最先入队、即将出队的节点）和队尾指针 <code>rear</code>（教材称 <code>queueIn</code>，指向最后入队的节点），初始均为 <code>NULL</code>：</p>
          <pre class="code-snippet">Node *front = NULL, *rear = NULL;

void enqueue(int v) {
    Node *n = (Node *)malloc(sizeof(Node));
    if (!n) return;
    n-&gt;data = v;
    n-&gt;next = NULL;         /* 新队尾节点的 next 必须设为 NULL */
    if (front == NULL) {    /* 若原队列为空，队头和队尾同时指向新节点 */
        front = rear = n;
    } else {                /* 若非空，先让原队尾接上新节点，再更新 rear */
        rear-&gt;next = n;
        rear = n;
    }
}

int dequeue(void) {         /* Bronson 教材中亦称为 serve() */
    if (front == NULL) { printf("Queue is Empty!\n"); exit(1); }
    Node *temp = front;
    int val = temp-&gt;data;
    front = front-&gt;next;
    if (front == NULL) {    /* 极易漏掉的边界：若出队后队列变空，必须将 rear 也置为 NULL！ */
        rear = NULL;
    }
    free(temp);
    return val;
}</pre>`,
          noteEn: String.raw`<strong>Common Programming Errors (Bronson Ch 13):</strong> (1) Not checking return codes of <code>malloc()</code> and <code>realloc()</code>; (2) Not correctly updating <code>top</code>, <code>front</code>/<code>rear</code>, or <code>head</code> when inserting/removing the first or last node; (3) Updating pointers in the wrong order (e.g., setting <code>head = newNode</code> before <code>newNode-&gt;next = head</code>, creating a self-loop and losing the entire rest of the list!).`,
          noteZh: String.raw`<strong>第十三章常见编程错误总结（PPT Ch13）：</strong> ① 忘记检查 <code>malloc()</code> 和 <code>realloc()</code> 的 <code>NULL</code> 返回值；② 在空队列首次 <code>enqueue</code> 或单元素队列 <code>dequeue</code> 变空时，漏掉更新另一个端点指针（<code>front</code> 或 <code>rear</code>）；③ 指针赋值顺序写反（例如头插法先写 <code>head = n;</code> 再写 <code>n-&gt;next = head;</code>，导致 <code>n-&gt;next</code> 指向自己形成死循环，且原链表后续节点全部丢失泄漏！）。`
        }
      ]
    }
  ],
  lectureExercises: [
    {
      id: "lec-13-1",
      sourceEn: "Lab Sheet 13 — Titles 13-1 & 13-2 (Sum of n Numbers with malloc vs calloc)",
      sourceZh: "实验 13 题 13-1 与 13-2（分别使用 malloc() 与 calloc() 动态分配数组求 n 个数之和）",
      questionEn: String.raw`<p>Write two versions of a C program that reads the number of elements $n$, dynamically allocates an integer array of size $n$, reads $n$ integers from the user, prints their sum, and frees the memory:</p>
      <ol>
        <li><strong>Title 13-1:</strong> Use <code>malloc()</code> and <code>free()</code>.</li>
        <li><strong>Title 13-2:</strong> Use <code>calloc()</code> and <code>free()</code>, and explain how the initial memory contents before <code>scanf</code> differ between the two versions.</li>
      </ol>`,
      questionZh: String.raw`<p>编写两个版本的 C 程序：先读入元素个数 $n$，动态分配长度为 $n$ 的整型数组，读入用户输入的 $n$ 个整数并计算累加和，最后释放内存：</p>
      <ol>
        <li><strong>实验题 13-1：</strong> 使用 <code>malloc()</code> 和 <code>free()</code>。</li>
        <li><strong>实验题 13-2：</strong> 使用 <code>calloc()</code> 和 <code>free()</code>，并说明在调用 <code>scanf</code> 读入数据前，两个版本分配的内存初始值有何区别。</li>
      </ol>`,
      solutionEn: String.raw`<p><strong>Complete Code (combining Title 13-1 &amp; Title 13-2):</strong></p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int n, i, *ptr, sum = 0;
    printf("Enter number of elements: ");
    scanf("%d", &amp;n);

    /* Title 13-1: ptr = (int *)malloc(n * sizeof(int)); */
    /* Title 13-2: ptr = (int *)calloc(n, sizeof(int));  */
    ptr = (int *)malloc(n * sizeof(int));
    if (ptr == NULL) {
        printf("Error! memory not allocated.");
        exit(0);
    }

    printf("Enter elements: ");
    for (i = 0; i &lt; n; ++i) {
        scanf("%d", ptr + i);
        sum += *(ptr + i);
    }

    printf("Sum = %d\n", sum);
    free(ptr);
    return 0;
}</pre>
      <p><strong>Key Difference:</strong> <code>malloc(n * sizeof(int))</code> leaves the $n$ integers uninitialized (containing random garbage values), whereas <code>calloc(n, sizeof(int))</code> takes two arguments and initializes all $n$ integers to <code>0</code>.</p>`,
      solutionZh: String.raw`<p><strong>完整参考代码（实验题 13-1 与 13-2）：</strong></p>
      <pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int n, i, *ptr, sum = 0;
    printf("Enter number of elements: ");
    scanf("%d", &amp;n);

    /* 13-1 写法: ptr = (int *)malloc(n * sizeof(int)); */
    /* 13-2 写法: ptr = (int *)calloc(n, sizeof(int));  */
    ptr = (int *)malloc(n * sizeof(int));
    if (ptr == NULL) {
        printf("Error! memory not allocated.");
        exit(0);
    }

    printf("Enter elements: ");
    for (i = 0; i &lt; n; ++i) {
        scanf("%d", ptr + i);
        sum += *(ptr + i);
    }

    printf("Sum = %d\n", sum);
    free(ptr);
    return 0;
}</pre>
      <p><strong>核心区别：</strong> <code>malloc(n * sizeof(int))</code> 接收 1 个参数（总字节数），分配的内存中是未初始化的垃圾值；而 <code>calloc(n, sizeof(int))</code> 接收 2 个参数（元素个数与单个元素字节数），且会自动将分配的每个整数初始化为 <code>0</code>。</p>`,
      keyPointEn: String.raw`Notice the pointer arithmetic in the lab sheet: <code>scanf("%d", ptr + i)</code> passes the address <code>&amp;ptr[i]</code>, and <code>*(ptr + i)</code> accesses <code>ptr[i]</code>.`,
      keyPointZh: String.raw`注意实验指导书中的指针算术写法：<code>ptr + i</code> 等价于取地址 <code>&amp;ptr[i]</code>，而 <code>*(ptr + i)</code> 等价于 <code>ptr[i]</code>。`
    },
    {
      id: "lec-13-2",
      sourceEn: "Lab Sheet 13 — Title 13-3 (Resizing Array with realloc() and Printing Addresses)",
      sourceZh: "实验 13 题 13-3（用 realloc() 调整动态数组大小并打印各元素内存地址）",
      questionEn: String.raw`<p>Write a C program (Lab Title 13-3) that allocates an array of $n_1$ integers using <code>malloc()</code>, prints the memory addresses of all $n_1$ elements, then reads a new size $n_2$, resizes the array with <code>realloc(ptr, n2 * sizeof(int))</code>, prints the addresses of all $n_2$ elements, and finally calls <code>free(ptr)</code>.</p>`,
      questionZh: String.raw`<p>编写实验题 13-3 的程序：先输入大小 $n_1$ 并用 <code>malloc()</code> 分配整型数组，打印这 $n_1$ 个元素的内存地址；接着输入新大小 $n_2$，用 <code>realloc(ptr, n2 * sizeof(int))</code> 重新调整大小，打印新数组全部 $n_2$ 个元素的地址，最后释放内存。</p>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int *ptr, i, n1, n2;
    printf("Enter size: ");
    scanf("%d", &amp;n1);

    ptr = (int *)malloc(n1 * sizeof(int));
    printf("Addresses of previously allocated memory:\n");
    for (i = 0; i &lt; n1; ++i)
        printf("%p\n", (void *)(ptr + i));

    printf("\nEnter the new size: ");
    scanf("%d", &amp;n2);

    /* Relocating the memory */
    ptr = (int *)realloc(ptr, n2 * sizeof(int));
    printf("Addresses of newly allocated memory:\n");
    for (i = 0; i &lt; n2; ++i)
        printf("%p\n", (void *)(ptr + i));

    free(ptr);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

int main(void) {
    int *ptr, i, n1, n2;
    printf("Enter size: ");
    scanf("%d", &amp;n1);

    ptr = (int *)malloc(n1 * sizeof(int));
    printf("Addresses of previously allocated memory:\n");
    for (i = 0; i &lt; n1; ++i)
        printf("%p\n", (void *)(ptr + i));

    printf("\nEnter the new size: ");
    scanf("%d", &amp;n2);

    /* 重新调整堆内存块大小 */
    ptr = (int *)realloc(ptr, n2 * sizeof(int));
    printf("Addresses of newly allocated memory:\n");
    for (i = 0; i &lt; n2; ++i)
        printf("%p\n", (void *)(ptr + i));

    free(ptr);
    return 0;
}</pre>`,
      keyPointEn: String.raw`Adjacent elements <code>ptr + i</code> and <code>ptr + i + 1</code> differ in address by <code>sizeof(int)</code> (typically 4 bytes). When $n_2$ is small, <code>realloc</code> often extends the block in place (same starting address); when $n_2$ is large, <code>realloc</code> may move the block to a brand-new starting address!`,
      keyPointZh: String.raw`观察输出可以发现：相邻元素 <code>ptr + i</code> 的地址相差 <code>sizeof(int)</code>（通常为 4 字节）。当 $n_2$ 较小时，<code>realloc</code> 往往原地扩展（首地址不变）；当 $n_2$ 较大且原位置后方空间不足时，<code>realloc</code> 会将数组整体搬迁到全新的堆地址！`
    },
    {
      id: "lec-13-3",
      sourceEn: "Lab Sheet 13 — Title 13-4 (Queue Implementation Using Linked List with Recursive Display)",
      sourceZh: "实验 13 题 13-4（使用单向链表实现队列：enqueue、dequeue 与递归打印 display）",
      questionEn: String.raw`<p>Implement a dynamic Queue using a singly linked list (Lab Title 13-4) with structure <code>node { int data; struct node *next; }</code> and global pointers <code>front</code> and <code>rear</code>:</p>
      <ol>
        <li><code>initialize()</code>: sets <code>front = rear = NULL</code>.</li>
        <li><code>isempty()</code>: returns whether the queue is empty.</li>
        <li><code>enqueue(int value)</code>: appends a new node at <code>rear</code> (handling the empty-queue case).</li>
        <li><code>dequeue()</code>: removes and returns the front element's data (freeing the node).</li>
        <li><code>display(node *head)</code>: <strong>recursively</strong> prints all nodes from <code>front</code> to <code>rear</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>按照实验题 13-4 要求，使用单向链表实现动态队列（节点 <code>node { int data; struct node *next; }</code>，全局指针 <code>front</code> 与 <code>rear</code>）：</p>
      <ol>
        <li><code>initialize()</code>：初始化 <code>front = rear = NULL</code>。</li>
        <li><code>isempty()</code>：判断队列是否为空。</li>
        <li><code>enqueue(int value)</code>：在队尾 <code>rear</code> 插入新节点（需区分队列是否为空）。</li>
        <li><code>dequeue()</code>：移除队头 <code>front</code> 节点、释放内存并返回其数据。</li>
        <li><code>display(node *head)</code>：用<strong>递归函数</strong>打印从队头到队尾的所有元素。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
typedef struct node node;

node *front;
node *rear;

void initialize(void) {
    front = rear = NULL;
}

int isempty(void) {
    return (rear == NULL);
}

void enqueue(int value) {
    node *tmp = (node *)malloc(sizeof(node));
    tmp-&gt;data = value;
    tmp-&gt;next = NULL;
    if (!isempty()) {
        rear-&gt;next = tmp;
        rear = tmp;
    } else {
        front = rear = tmp;
    }
}

int dequeue(void) {
    node *tmp;
    int n = front-&gt;data;
    tmp = front;
    front = front-&gt;next;
    if (front == NULL) rear = NULL;
    free(tmp);
    return n;
}

void display(node *head) {
    if (head == NULL) {
        printf("NULL\n");
    } else {
        printf("%d\n", head-&gt;data);
        display(head-&gt;next);
    }
}

int main(void) {
    initialize();
    enqueue(10);
    enqueue(20);
    enqueue(30);
    printf("Queue before dequeue\n");
    display(front);
    dequeue();
    printf("Queue after dequeue\n");
    display(front);
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
typedef struct node node;

node *front;
node *rear;

void initialize(void) {
    front = rear = NULL;
}

int isempty(void) {
    return (rear == NULL);
}

void enqueue(int value) {
    node *tmp = (node *)malloc(sizeof(node));
    tmp-&gt;data = value;
    tmp-&gt;next = NULL;
    if (!isempty()) {
        rear-&gt;next = tmp;
        rear = tmp;
    } else {
        front = rear = tmp;
    }
}

int dequeue(void) {
    node *tmp;
    int n = front-&gt;data;
    tmp = front;
    front = front-&gt;next;
    if (front == NULL) rear = NULL;
    free(tmp);
    return n;
}

void display(node *head) {
    if (head == NULL) {
        printf("NULL\n");
    } else {
        printf("%d\n", head-&gt;data);
        display(head-&gt;next);
    }
}

int main(void) {
    initialize();
    enqueue(10);
    enqueue(20);
    enqueue(30);
    printf("Queue before dequeue\n");
    display(front);
    dequeue();
    printf("Queue after dequeue\n");
    display(front);
    return 0;
}</pre>`,
      keyPointEn: String.raw`In <code>enqueue(10), enqueue(20), enqueue(30)</code>, <code>10</code> is at <code>front</code> and <code>30</code> is at <code>rear</code>. Calling <code>dequeue()</code> removes <code>10</code> (FIFO!), leaving <code>20 -&gt; 30 -&gt; NULL</code>.`,
      keyPointZh: String.raw`依次入队 <code>10, 20, 30</code> 后，<code>10</code> 在队头 <code>front</code>，<code>30</code> 在队尾 <code>rear</code>。调用一次 <code>dequeue()</code> 会移出最早入队的 <code>10</code>（先进先出 FIFO），剩余 <code>20 -&gt; 30 -&gt; NULL</code>。`
    },
    {
      id: "lec-13-4",
      sourceEn: "Lab Sheet 13 — Title 13-5 (Stack Implementation Using Linked List)",
      sourceZh: "实验 13 题 13-5（使用单向链表实现栈：push、pop、Top 与 isempty）",
      questionEn: String.raw`<p>Implement a dynamic Stack using a singly linked list (Lab Title 13-5) with global pointer <code>node *top</code>:</p>
      <ol>
        <li><code>push(int value)</code>: allocates a node and pushes it onto <code>top</code>.</li>
        <li><code>pop()</code>: removes and returns the top element's value, freeing the node.</li>
        <li><code>Top()</code>: returns the value at <code>top</code> without removing it (peek).</li>
        <li>Trace the output when we push <code>10, 20, 30</code>, print <code>Top()</code>, call <code>pop()</code>, and print <code>Top()</code> again.</li>
      </ol>`,
      questionZh: String.raw`<p>按照实验题 13-5 要求，使用单向链表实现动态栈（全局栈顶指针 <code>node *top</code>）：</p>
      <ol>
        <li><code>push(int value)</code>：分配新节点并压入栈顶 <code>top</code>。</li>
        <li><code>pop()</code>：弹出栈顶节点、释放其内存并返回其值。</li>
        <li><code>Top()</code>：返回栈顶元素的值但不弹出（即 peek 操作）。</li>
        <li>追踪依次压入 <code>10, 20, 30</code> 后打印 <code>Top()</code>、执行一次 <code>pop()</code> 后再打印 <code>Top()</code> 的输出。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
typedef struct node node;

node *top;

void initialize(void) { top = NULL; }

void push(int value) {
    node *tmp = (node *)malloc(sizeof(node));
    tmp-&gt;data = value;
    tmp-&gt;next = top;
    top = tmp;
}

int pop(void) {
    node *tmp = top;
    int n = tmp-&gt;data;
    top = top-&gt;next;
    free(tmp);
    return n;
}

int Top(void) { return top-&gt;data; }

int isempty(void) { return top == NULL; }

void display(node *head) {
    if (head == NULL) printf("NULL\n");
    else {
        printf("%d\n", head-&gt;data);
        display(head-&gt;next);
    }
}

int main(void) {
    initialize();
    push(10);
    push(20);
    push(30);
    printf("The top is %d\n", Top());
    pop();
    printf("The top after pop is %d\n", Top());
    display(top);
    return 0;
}</pre>
      <p><strong>Output Trace:</strong> After pushing 10, 20, 30, the list from <code>top</code> is <code>30 -&gt; 20 -&gt; 10 -&gt; NULL</code>. Thus <code>The top is 30</code>. After <code>pop()</code> removes 30, <code>The top after pop is 20</code>, and <code>display(top)</code> prints <code>20</code>, <code>10</code>, <code>NULL</code>.</p>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;

struct node {
    int data;
    struct node *next;
};
typedef struct node node;

node *top;

void initialize(void) { top = NULL; }

void push(int value) {
    node *tmp = (node *)malloc(sizeof(node));
    tmp-&gt;data = value;
    tmp-&gt;next = top;
    top = tmp;
}

int pop(void) {
    node *tmp = top;
    int n = tmp-&gt;data;
    top = top-&gt;next;
    free(tmp);
    return n;
}

int Top(void) { return top-&gt;data; }

int isempty(void) { return top == NULL; }

void display(node *head) {
    if (head == NULL) printf("NULL\n");
    else {
        printf("%d\n", head-&gt;data);
        display(head-&gt;next);
    }
}

int main(void) {
    initialize();
    push(10);
    push(20);
    push(30);
    printf("The top is %d\n", Top());
    pop();
    printf("The top after pop is %d\n", Top());
    display(top);
    return 0;
}</pre>
      <p><strong>输出追踪：</strong> 依次压入 10、20、30 后，从 <code>top</code> 出发的链表顺序为 <code>30 -&gt; 20 -&gt; 10 -&gt; NULL</code>（后进先出 LIFO）。因此首次打印 <code>The top is 30</code>；调用 <code>pop()</code> 弹出 30 后，打印 <code>The top after pop is 20</code>，随后 <code>display(top)</code> 依次输出 <code>20</code>、<code>10</code>、<code>NULL</code>。</p>`,
      keyPointEn: String.raw`Compare Lab 13-4 (Queue) and Lab 13-5 (Stack): with the exact same inputs <code>10, 20, 30</code>, the Queue's <code>front</code> is <code>10</code>, whereas the Stack's <code>top</code> is <code>30</code>!`,
      keyPointZh: String.raw`对比实验 13-4（队列）与实验 13-5（栈）：同样依次输入 <code>10, 20, 30</code>，队列的队头是 <code>10</code>（最早进入），而栈的栈顶是 <code>30</code>（最晚进入）！`
    },
    {
      id: "lec-13-5",
      sourceEn: "Mini Project 4.3 — Dynamic Array Manager (DynArray with realloc & memmove)",
      sourceZh: "综合微型项目 4.3 —— 动态数组管理器（基于 realloc 倍增与 memmove 插入删除）",
      questionEn: String.raw`<p>Design a complete <code>DynArray</code> module (<code>typedef struct { int *data; size_t size, cap; } DynArray;</code>) that supports:</p>
      <ul>
        <li><code>init(DynArray *a)</code>: starts empty with <code>data = NULL, size = 0, cap = 0</code>.</li>
        <li><code>append(DynArray *a, int v)</code>: grows capacity (starting at 4, then $\times 2$) via safe <code>realloc</code> when <code>size == cap</code>.</li>
        <li><code>insertAt(DynArray *a, size_t i, int v)</code> and <code>removeAt(DynArray *a, size_t i)</code>: shifts elements using <code>memmove</code>.</li>
      </ul>`,
      questionZh: String.raw`<p>设计一个完整的动态数组管理模块 <code>DynArray</code>（<code>typedef struct { int *data; size_t size, cap; } DynArray;</code>），支持以下操作：</p>
      <ul>
        <li><code>init(DynArray *a)</code>：初始化为空（<code>data = NULL, size = 0, cap = 0</code>）。</li>
        <li><code>append(DynArray *a, int v)</code>：当 <code>size == cap</code> 时用安全的 <code>realloc</code> 扩容（初始容量为 4，之后每次翻倍 $\times 2$）。</li>
        <li><code>insertAt(DynArray *a, size_t i, int v)</code> 与 <code>removeAt(DynArray *a, size_t i)</code>：利用 <code>&lt;string.h&gt;</code> 中的 <code>memmove</code> 高效平移元素。</li>
      </ul>`,
      solutionEn: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;

typedef struct { int *data; size_t size, cap; } DynArray;

void init(DynArray *a) { a-&gt;data = NULL; a-&gt;size = a-&gt;cap = 0; }

int append(DynArray *a, int v) {
    if (a-&gt;size == a-&gt;cap) {
        size_t nc = a-&gt;cap ? a-&gt;cap * 2 : 4;
        int *p = (int *)realloc(a-&gt;data, nc * sizeof(int));
        if (!p) return -1;
        a-&gt;data = p;
        a-&gt;cap = nc;
    }
    a-&gt;data[a-&gt;size++] = v;
    return 0;
}

int insertAt(DynArray *a, size_t i, int v) {
    if (i &gt; a-&gt;size) return -1;
    if (append(a, 0) &lt; 0) return -1; /* Ensures capacity &amp; increments size */
    memmove(&amp;a-&gt;data[i + 1], &amp;a-&gt;data[i], (a-&gt;size - i - 1) * sizeof(int));
    a-&gt;data[i] = v;
    return 0;
}

int removeAt(DynArray *a, size_t i) {
    if (i &gt;= a-&gt;size) return -1;
    memmove(&amp;a-&gt;data[i], &amp;a-&gt;data[i + 1], (a-&gt;size - i - 1) * sizeof(int));
    a-&gt;size--;
    return 0;
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;

typedef struct { int *data; size_t size, cap; } DynArray;

void init(DynArray *a) { a-&gt;data = NULL; a-&gt;size = a-&gt;cap = 0; }

int append(DynArray *a, int v) {
    if (a-&gt;size == a-&gt;cap) {
        size_t nc = a-&gt;cap ? a-&gt;cap * 2 : 4;
        int *p = (int *)realloc(a-&gt;data, nc * sizeof(int));
        if (!p) return -1;
        a-&gt;data = p;
        a-&gt;cap = nc;
    }
    a-&gt;data[a-&gt;size++] = v;
    return 0;
}

int insertAt(DynArray *a, size_t i, int v) {
    if (i &gt; a-&gt;size) return -1;
    if (append(a, 0) &lt; 0) return -1; /* 巧妙复用 append 完成扩容并将 size 加 1 */
    memmove(&amp;a-&gt;data[i + 1], &amp;a-&gt;data[i], (a-&gt;size - i - 1) * sizeof(int));
    a-&gt;data[i] = v;
    return 0;
}

int removeAt(DynArray *a, size_t i) {
    if (i &gt;= a-&gt;size) return -1;
    memmove(&amp;a-&gt;data[i], &amp;a-&gt;data[i + 1], (a-&gt;size - i - 1) * sizeof(int));
    a-&gt;size--;
    return 0;
}</pre>`,
      keyPointEn: String.raw`Why use <code>memmove</code> instead of <code>memcpy</code> when shifting array elements? Because the source slice <code>&amp;a-&gt;data[i]</code> and destination slice <code>&amp;a-&gt;data[i+1]</code> <strong>overlap in memory</strong>! <code>memcpy</code> has undefined behavior on overlapping regions, whereas <code>memmove</code> handles overlap safely.`,
      keyPointZh: String.raw`为什么在数组内部平移元素时必须用 <code>memmove</code> 而不能用 <code>memcpy</code>？因为源区间 <code>&amp;a-&gt;data[i]</code> 与目标区间 <code>&amp;a-&gt;data[i+1]</code> <strong>存在内存重叠（Overlap）</strong>！在重叠内存区域上调用 <code>memcpy</code> 属于未定义行为，而 <code>memmove</code> 保证能安全处理重叠搬移。`
    },
    {
      id: "lec-13-6",
      sourceEn: "Mini Project 4.4 — Sorted Linked List Phone Book",
      sourceZh: "综合微型项目 4.4 —— 按姓名自动排序的链表电话簿（含插入、查找、删除、文件持久化与全表释放）",
      questionEn: String.raw`<p>Implement the core linked-list operations of Mini Project 4.4 (Phone Book) where each node is <code>typedef struct Node { char name[32], phone[16]; struct Node *next; } Node;</code>:</p>
      <ol>
        <li><code>addSorted(const char *n, const char *p)</code>: inserts a new contact in alphabetical order by <code>name</code> using <code>strcmp</code>.</li>
        <li><code>del(const char *n)</code>: deletes a contact matching <code>name</code> using the <code>prev</code>/<code>cur</code> pointer idiom and frees the node.</li>
        <li><code>freeAll()</code>: frees every node before program exit.</li>
      </ol>`,
      questionZh: String.raw`<p>实现综合项目 4.4（链表电话簿）的核心链表函数，节点定义为 <code>typedef struct Node { char name[32], phone[16]; struct Node *next; } Node;</code>：</p>
      <ol>
        <li><code>addSorted(const char *n, const char *p)</code>：利用 <code>strcmp</code> 按姓名 <code>name</code> 的字典序自动将新联系人插入到正确位置。</li>
        <li><code>del(const char *n)</code>：使用 <code>prev</code>/<code>cur</code> 双指针法查找并删除指定姓名的节点，同时释放其堆内存。</li>
        <li><code>freeAll()</code>：在退出程序前释放整条链表的所有节点。</li>
      </ol>`,
      solutionEn: String.raw`<pre class="code-snippet">typedef struct Node {
    char name[32];
    char phone[16];
    struct Node *next;
} Node;

Node *head = NULL;

Node *mk(const char *n, const char *p) {
    Node *x = (Node *)malloc(sizeof(Node));
    if (!x) return NULL;
    strncpy(x-&gt;name, n, 31); x-&gt;name[31] = '\0';
    strncpy(x-&gt;phone, p, 15); x-&gt;phone[15] = '\0';
    x-&gt;next = NULL;
    return x;
}

void addSorted(const char *n, const char *p) {
    Node *x = mk(n, p);
    if (!x) return;
    if (!head || strcmp(n, head-&gt;name) &lt; 0) {
        x-&gt;next = head;
        head = x;
        return;
    }
    Node *cur = head;
    while (cur-&gt;next &amp;&amp; strcmp(n, cur-&gt;next-&gt;name) &gt;= 0)
        cur = cur-&gt;next;
    x-&gt;next = cur-&gt;next;
    cur-&gt;next = x;
}

void del(const char *n) {
    Node *cur = head, *prev = NULL;
    while (cur) {
        if (strcmp(cur-&gt;name, n) == 0) {
            if (prev) prev-&gt;next = cur-&gt;next;
            else head = cur-&gt;next;
            free(cur);
            printf("Deleted.\n");
            return;
        }
        prev = cur;
        cur = cur-&gt;next;
    }
    printf("Not found.\n");
}

void freeAll(void) {
    while (head) {
        Node *n = head-&gt;next;
        free(head);
        head = n;
    }
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">typedef struct Node {
    char name[32];
    char phone[16];
    struct Node *next;
} Node;

Node *head = NULL;

Node *mk(const char *n, const char *p) {
    Node *x = (Node *)malloc(sizeof(Node));
    if (!x) return NULL;
    strncpy(x-&gt;name, n, 31); x-&gt;name[31] = '\0';
    strncpy(x-&gt;phone, p, 15); x-&gt;phone[15] = '\0';
    x-&gt;next = NULL;
    return x;
}

void addSorted(const char *n, const char *p) {
    Node *x = mk(n, p);
    if (!x) return;
    /* 情形 1：空链表，或新名字字典序小于首节点 -> 头插 */
    if (!head || strcmp(n, head-&gt;name) &lt; 0) {
        x-&gt;next = head;
        head = x;
        return;
    }
    /* 情形 2：寻找插入位置的前驱节点 cur */
    Node *cur = head;
    while (cur-&gt;next &amp;&amp; strcmp(n, cur-&gt;next-&gt;name) &gt;= 0)
        cur = cur-&gt;next;
    x-&gt;next = cur-&gt;next;
    cur-&gt;next = x;
}

void del(const char *n) {
    Node *cur = head, *prev = NULL;
    while (cur) {
        if (strcmp(cur-&gt;name, n) == 0) {
            if (prev) prev-&gt;next = cur-&gt;next;
            else head = cur-&gt;next; /* 删除的是头节点 */
            free(cur);
            printf("Deleted.\n");
            return;
        }
        prev = cur;
        cur = cur-&gt;next;
    }
    printf("Not found.\n");
}

void freeAll(void) {
    while (head) {
        Node *n = head-&gt;next;
        free(head);
        head = n;
    }
}</pre>`,
      keyPointEn: String.raw`Look closely at <code>addSorted</code>: testing <code>strcmp(n, cur-&gt;next-&gt;name) &gt;= 0</code> (looking one node ahead via <code>cur-&gt;next</code>) stops <code>cur</code> at the exact node <em>before</em> the insertion point, so we don't even need a separate <code>prev</code> pointer during insertion!`,
      keyPointZh: String.raw`细看 <code>addSorted</code> 的精妙技巧：循环条件向前探查一步（比较 <code>cur-&gt;next-&gt;name</code>），使 <code>cur</code> 恰好停在插入位置的<strong>前驱节点</strong>上，从而无需额外维护 <code>prev</code> 指针即可直接完成 <code>x-&gt;next = cur-&gt;next; cur-&gt;next = x;</code>！`
    }
  ],
  examPatterns: [
    {
      titleEn: "Pattern 1: Linked List Pointer Surgery (Insert, Delete, Reverse, Free)",
      titleZh: "考法一：链表指针“外科手术”（有序插入、按值删除、反转与释放）",
      freq: "★★★★★",
      descEn: String.raw`Exams frequently give a partial linked-list function with 2–3 blank lines or ask you to spot the bug. Always check: (1) When inserting <code>x</code> after <code>cur</code>, you <strong>must</strong> set <code>x-&gt;next = cur-&gt;next;</code> <em>before</em> <code>cur-&gt;next = x;</code>; (2) When deleting the first node (<code>prev == NULL</code>), you must update <code>head = cur-&gt;next;</code>; (3) When freeing a list in a loop, you must save <code>next = cur-&gt;next;</code> <em>before</em> calling <code>free(cur);</code>.`,
      descZh: String.raw`期末代码填空与改错必考题！务必死磕三条铁律：① 在 <code>cur</code> 后插入新节点 <code>x</code> 时，必须<strong>先连后继</strong>（<code>x-&gt;next = cur-&gt;next;</code>）<strong>再改前驱</strong>（<code>cur-&gt;next = x;</code>）；② 删除节点时必须特判<strong>头节点情形</strong>（<code>prev == NULL</code> 时更新 <code>head = cur-&gt;next;</code>）；③ 循环释放整条链表时，必须在 <code>free(cur)</code> <strong>之前</strong>用临时指针保存 <code>cur-&gt;next</code>！`
    },
    {
      titleEn: "Pattern 2: Stack (LIFO) vs. Queue (FIFO) Trace & Pointer Integrity",
      titleZh: "考法二：栈（LIFO）与队列（FIFO）的输入输出序列追踪及首尾指针维护",
      freq: "★★★★★",
      descEn: String.raw`Given a sequence of <code>push</code>/<code>pop</code> or <code>enqueue</code>/<code>serve</code> operations (like Bronson Programs 13.5 &amp; 13.6 or Lab 13-4 &amp; 13-5), trace the exact output order and final pointer state. Remember that popping all items from a stack <strong>reverses</strong> their input order, while serving all items from a queue <strong>preserves</strong> their input order.`,
      descZh: String.raw`给定一串入栈/出栈（<code>push</code>/<code>pop</code>）或入队/出队（<code>enqueue</code>/<code>dequeue</code>）操作（如教材程序 13.5、13.6 及实验 13-4、13-5），写出输出序列。牢记：栈（LIFO）全部弹出后顺序与输入<strong>完全相反</strong>；队列（FIFO）全部出队后顺序与输入<strong>完全一致</strong>。`
    },
    {
      titleEn: "Pattern 3: Heap Memory Bugs (malloc vs calloc, realloc Leak, Use-After-Free)",
      titleZh: "考法三：堆内存分配函数辨析（malloc vs calloc）与内存泄漏/悬空指针诊断",
      freq: "★★★★☆",
      descEn: String.raw`Multiple-choice and short-answer questions test: (1) <code>calloc(n, sz)</code> zero-initializes memory while <code>malloc(n * sz)</code> does not; (2) Forgetting to multiply by <code>sizeof(int)</code> in <code>malloc(n)</code> allocates only $n$ bytes instead of $n$ integers; (3) Calling <code>realloc</code> without checking for <code>NULL</code> or continuing to use the old pointer after <code>realloc</code> moves the block.`,
      descZh: String.raw`选择题与简答题高频考点：① <code>calloc(n, sz)</code> 会将内存清零而 <code>malloc(n * sz)</code> 不会；② 写 <code>malloc(n)</code> 忘记乘 <code>sizeof(int)</code> 会导致只分配了 $n$ 个字节而非 $n$ 个整型（缓冲区溢出！）；③ <code>realloc</code> 可能搬迁内存块，旧指针会沦为悬空指针。`
    }
  ],
  practiceQuestions: [
    {
      id: "c-lang-ch13-q1",
      type: "mcq",
      difficulty: "easy",
      sourceTagEn: "Section 13.1 — malloc vs. calloc & sizeof",
      sourceTagZh: "13.1 节 —— malloc 与 calloc 参数及初始化辨析",
      questionEn: String.raw`<p>Suppose <code>sizeof(int) == 4</code>. Which of the following statements dynamically allocates an array of 25 integers on the heap and guarantees that every element is initialized to <code>0</code>?</p>
      <ol type="A">
        <li><code>int *p = (int *)malloc(25);</code></li>
        <li><code>int *p = (int *)malloc(25 * sizeof(int));</code></li>
        <li><code>int *p = (int *)calloc(25, sizeof(int));</code></li>
        <li><code>int *p = (int *)realloc(NULL, 25 * sizeof(int));</code></li>
      </ol>`,
      questionZh: String.raw`<p>假设在当前平台上 <code>sizeof(int) == 4</code>。下列哪条语句能够在堆上动态分配包含 25 个整型的数组，并保证每个元素都被自动初始化为 <code>0</code>？</p>
      <ol type="A">
        <li><code>int *p = (int *)malloc(25);</code></li>
        <li><code>int *p = (int *)malloc(25 * sizeof(int));</code></li>
        <li><code>int *p = (int *)calloc(25, sizeof(int));</code></li>
        <li><code>int *p = (int *)realloc(NULL, 25 * sizeof(int));</code></li>
      </ol>`,
      hintEn: String.raw`Check which function takes two arguments (element count and element size) and zero-initializes the allocated block.`,
      hintZh: String.raw`回忆哪个函数接收两个参数（元素个数与单个元素大小）并将分配的内存块全部清零。`,
      answerShortEn: String.raw`C: int *p = (int *)calloc(25, sizeof(int));`,
      answerShortZh: String.raw`C：int *p = (int *)calloc(25, sizeof(int));`,
      solutionEn: String.raw`<ul>
        <li><strong>A is wrong:</strong> Allocates only 25 bytes (enough for 6 ints), and leaves them uninitialized.</li>
        <li><strong>B and D are wrong:</strong> Both allocate $25 \times 4 = 100$ bytes, but <code>malloc</code> and <code>realloc</code> leave the memory uninitialized (garbage values).</li>
        <li><strong>C is correct:</strong> <code>calloc(25, sizeof(int))</code> allocates $25 \times 4 = 100$ bytes and initializes all bits to zero.</li>
      </ul>`,
      solutionZh: String.raw`<ul>
        <li><strong>A 错误：</strong> 只分配了 25 个字节（仅够存 6 个 <code>int</code>），且未初始化。</li>
        <li><strong>B 和 D 错误：</strong> 虽然正确分配了 $25 \times 4 = 100$ 字节，但 <code>malloc</code> 和 <code>realloc</code> 均不会对内存进行清零初始化（内容为随机垃圾值）。</li>
        <li><strong>C 正确：</strong> <code>calloc(25, sizeof(int))</code> 分配 25 个整型空间并将所有字节初始化为 0。</li>
      </ul>`
    },
    {
      id: "c-lang-ch13-q2",
      type: "tf",
      difficulty: "medium",
      sourceTagEn: "Sections 13.1 & 13.2 — Heap Safety, free(), and realloc()",
      sourceTagZh: "13.1–13.2 节 —— free() 与 realloc() 行为正误判断",
      questionEn: String.raw`<p>Determine whether each of the following statements about dynamic memory in ANSI C is <strong>True</strong> or <strong>False</strong>:</p>
      <ol>
        <li>Calling <code>free(NULL);</code> causes a segmentation fault at run time.</li>
        <li>When <code>realloc(ptr, new_size)</code> returns <code>NULL</code> because the heap is full, it automatically frees the original block pointed to by <code>ptr</code>.</li>
        <li>If <code>realloc(ptr, new_size)</code> moves the buffer to a new memory address, it automatically frees the old memory block at <code>ptr</code>.</li>
        <li>After calling <code>free(ptr);</code>, the pointer variable <code>ptr</code> is automatically set to <code>NULL</code> by <code>free()</code>.</li>
      </ol>`,
      questionZh: String.raw`<p>判断下列关于 ANSI C 动态内存管理的四个说法的<strong>真假（True / False）</strong>并说明理由：</p>
      <ol>
        <li>在运行时调用 <code>free(NULL);</code> 会触发段错误（Segmentation Fault）。</li>
        <li>当堆空间不足导致 <code>realloc(ptr, new_size)</code> 返回 <code>NULL</code> 时，它会自动释放原指针 <code>ptr</code> 指向的旧内存块。</li>
        <li>当 <code>realloc(ptr, new_size)</code> 将数据搬迁到新的内存地址时，它会自动释放原地址 <code>ptr</code> 处的旧内存块。</li>
        <li>调用 <code>free(ptr);</code> 后，<code>free()</code> 函数会自动把调用者手中的指针变量 <code>ptr</code> 修改为 <code>NULL</code>。</li>
      </ol>`,
      hintEn: String.raw`Remember that C passes arguments by value: can <code>free(ptr)</code> modify the variable <code>ptr</code> itself?`,
      hintZh: String.raw`别忘了 C 语言参数全部是按值传递（Pass by Value）：<code>free(ptr)</code> 能修改实参变量 <code>ptr</code> 本身的值吗？`,
      answerShortEn: String.raw`1: False, 2: False, 3: True, 4: False`,
      answerShortZh: String.raw`1：假（False），2：假（False），3：真（True），4：假（False）`,
      solutionEn: String.raw`<ol>
        <li><strong>False:</strong> The C standard guarantees that <code>free(NULL)</code> is a safe no-op (does nothing).</li>
        <li><strong>False:</strong> If <code>realloc</code> fails and returns <code>NULL</code>, the original memory block is <strong>not</strong> freed and its contents remain intact. That is why you must assign the result of <code>realloc</code> to a temporary pointer <code>tmp</code> first!</li>
        <li><strong>True:</strong> When <code>realloc</code> succeeds and relocates the block to a new address, it copies the old contents and automatically frees the old block (so you must never call <code>free</code> on the old pointer).</li>
        <li><strong>False:</strong> Since <code>ptr</code> is passed by value to <code>void free(void *ptr)</code>, <code>free()</code> cannot modify the caller's pointer variable <code>ptr</code>. <code>ptr</code> becomes a dangling pointer unless you explicitly write <code>ptr = NULL;</code>.</li>
      </ol>`,
      solutionZh: String.raw`<ol>
        <li><strong>False（假）：</strong> ANSI C 标准明确规定 <code>free(NULL)</code> 不执行任何操作，完全安全。</li>
        <li><strong>False（假）：</strong> 当 <code>realloc</code> 失败返回 <code>NULL</code> 时，原内存块 <code>ptr</code> <strong>不会被释放</strong>，数据仍然保留。因此必须用临时指针接收返回值，否则直接覆盖 <code>ptr</code> 会造成内存泄漏。</li>
        <li><strong>True（真）：</strong> 当 <code>realloc</code> 成功并将数据搬迁到新地址时，旧地址处的内存块已被 <code>realloc</code> 自动释放，程序员绝不能再对旧指针调用 <code>free</code>。</li>
        <li><strong>False（假）：</strong> C 语言按值传递参数，<code>free(ptr)</code> 无法修改实参变量 <code>ptr</code> 本身。调用后 <code>ptr</code> 仍保存旧地址（悬空指针），必须手动执行 <code>ptr = NULL;</code>。</li>
      </ol>`
    },
    {
      id: "c-lang-ch13-q3",
      type: "calc",
      difficulty: "easy",
      sourceTagEn: "Section 13.2 — Amortized Doubling Capacity Trace",
      sourceTagZh: "13.2 节 —— 动态数组倍增扩容状态追踪",
      questionEn: String.raw`<p>In the <code>DynArray</code> of Mini Project 4.3, <code>init(&amp;a)</code> sets <code>size = 0, cap = 0</code>. Whenever <code>append(&amp;a, v)</code> sees <code>size == cap</code>, it updates <code>cap = (cap == 0) ? 4 : cap * 2</code> and calls <code>realloc</code>. If we start with an initialized empty array and call <code>append</code> <strong>9 times</strong> in a row, how many total calls to <code>realloc</code> occur, and what are the final values of <code>a.size</code> and <code>a.cap</code>?</p>`,
      questionZh: String.raw`<p>在综合项目 4.3 的动态数组 <code>DynArray</code> 中，<code>init(&amp;a)</code> 将 <code>size</code> 和 <code>cap</code> 均设为 <code>0</code>。每次调用 <code>append(&amp;a, v)</code> 时，若发现 <code>size == cap</code>，则按规则 <code>cap = (cap == 0) ? 4 : cap * 2</code> 計算新容量并调用一次 <code>realloc</code>。若从空数组开始连续调用 <strong>9 次</strong> <code>append</code>，一共触发了多少次 <code>realloc</code>？最终的 <code>a.size</code> 和 <code>a.cap</code> 分别是多少？</p>`,
      hintEn: String.raw`Trace on which append calls (1st, 2nd, ..., 9th) the condition <code>size == cap</code> holds before inserting the element.`,
      hintZh: String.raw`逐步追踪在第几次 <code>append</code> 刚进入函数时满足 <code>size == cap</code>。`,
      answerShortEn: String.raw`3 calls to realloc; final size = 9, final cap = 16`,
      answerShortZh: String.raw`共调用 3 次 realloc；最终 size = 9，cap = 16`,
      solutionEn: String.raw`<ul>
        <li><strong>1st append (<code>size=0, cap=0</code>):</strong> <code>size == cap</code> holds &rarr; 1st <code>realloc</code> sets <code>cap = 4</code>, then <code>size</code> becomes 1. (2nd, 3rd, 4th appends fit without realloc, reaching <code>size = 4, cap = 4</code>.)</li>
        <li><strong>5th append (<code>size=4, cap=4</code>):</strong> <code>size == cap</code> holds &rarr; 2nd <code>realloc</code> doubles <code>cap = 8</code>, then <code>size</code> becomes 5. (6th, 7th, 8th appends fit without realloc, reaching <code>size = 8, cap = 8</code>.)</li>
        <li><strong>9th append (<code>size=8, cap=8</code>):</strong> <code>size == cap</code> holds &rarr; 3rd <code>realloc</code> doubles <code>cap = 16</code>, then <code>size</code> becomes 9.</li>
      </ul>
      <p>Total <code>realloc</code> calls = <strong>3</strong>; final <code>size = 9</code>, final <code>cap = 16</code>.</p>`,
      solutionZh: String.raw`<ul>
        <li><strong>第 1 次 append（进入时 <code>size=0, cap=0</code>）：</strong> 触发第 1 次 <code>realloc</code>，<code>cap</code> 变为 <code>4</code>，随后 <code>size</code> 变为 1。（第 2、3、4 次无需扩容，结束后 <code>size=4, cap=4</code>。）</li>
        <li><strong>第 5 次 append（进入时 <code>size=4, cap=4</code>）：</strong> 触发第 2 次 <code>realloc</code>，<code>cap</code> 翻倍为 <code>8</code>，随后 <code>size</code> 变为 5。（第 6、7、8 次无需扩容，结束后 <code>size=8, cap=8</code>。）</li>
        <li><strong>第 9 次 append（进入时 <code>size=8, cap=8</code>）：</strong> 触发第 3 次 <code>realloc</code>，<code>cap</code> 翻倍为 <code>16</code>，随后 <code>size</code> 变为 9。</li>
      </ul>
      <p>因此共调用 <strong>3 次</strong> <code>realloc</code>，最终 <code>a.size = 9</code>，<code>a.cap = 16</code>。</p>`
    },
    {
      id: "c-lang-ch13-q4",
      type: "mcq",
      difficulty: "medium",
      sourceTagEn: "Section 13.3 — Singly Linked List Insertion Order Trap",
      sourceTagZh: "13.3 节 —— 单向链表节点插入指针顺序陷阱",
      questionEn: String.raw`<p>Suppose <code>cur</code> points to a node in a non-empty singly linked list, and <code>x</code> points to a newly allocated node that we want to insert <strong>immediately after</strong> <code>cur</code>. Which pair of statements correctly splices <code>x</code> into the list without losing the rest of the list?</p>
      <ol type="A">
        <li><code>cur-&gt;next = x; x-&gt;next = cur-&gt;next;</code></li>
        <li><code>x-&gt;next = cur-&gt;next; cur-&gt;next = x;</code></li>
        <li><code>x-&gt;next = cur; cur-&gt;next = x-&gt;next;</code></li>
        <li><code>cur = x-&gt;next; x-&gt;next = cur;</code></li>
      </ol>`,
      questionZh: String.raw`<p>设指针 <code>cur</code> 指向非空单向链表中的某个节点，<code>x</code> 指向刚用 <code>malloc</code> 分配好的新节点。若要将 <code>x</code> 插入在 <code>cur</code> <strong>紧后面</strong>，下列哪组语句能正确完成插入且不会丢失后续链表？</p>
      <ol type="A">
        <li><code>cur-&gt;next = x; x-&gt;next = cur-&gt;next;</code></li>
        <li><code>x-&gt;next = cur-&gt;next; cur-&gt;next = x;</code></li>
        <li><code>x-&gt;next = cur; cur-&gt;next = x-&gt;next;</code></li>
        <li><code>cur = x-&gt;next; x-&gt;next = cur;</code></li>
      </ol>`,
      hintEn: String.raw`What happens to the old value of <code>cur-&gt;next</code> if you overwrite <code>cur-&gt;next = x;</code> first?`,
      hintZh: String.raw`如果先执行 <code>cur-&gt;next = x;</code>，原来保存在 <code>cur-&gt;next</code> 里的后继节点地址会变成什么？`,
      answerShortEn: String.raw`B: x->next = cur->next; cur->next = x;`,
      answerShortZh: String.raw`B：x->next = cur->next; cur->next = x;`,
      solutionEn: String.raw`<p><strong>B is correct.</strong> You must first copy the address of the successor node (<code>cur-&gt;next</code>) into <code>x-&gt;next</code>, and only then update <code>cur-&gt;next = x</code>. In option A, setting <code>cur-&gt;next = x</code> first overwrites the only pointer to the rest of the list, and then <code>x-&gt;next = cur-&gt;next</code> sets <code>x-&gt;next = x</code> (an infinite self-loop!).</p>`,
      solutionZh: String.raw`<p><strong>B 正确。</strong> 必须先让新节点的 <code>next</code> 接管原后继节点（<code>x-&gt;next = cur-&gt;next;</code>），再把前驱节点的 <code>next</code> 指向新节点（<code>cur-&gt;next = x;</code>）。若按 A 先执行 <code>cur-&gt;next = x;</code>，原后继节点的地址会被覆盖丢失（内存泄漏），紧接着 <code>x-&gt;next = cur-&gt;next;</code> 会变成 <code>x-&gt;next = x;</code>（自环死循环！）。</p>`
    },
    {
      id: "c-lang-ch13-q5",
      type: "calc",
      difficulty: "medium",
      sourceTagEn: "Section 13.4 & Lab 13-4 / 13-5 — Stack vs. Queue Output Trace",
      sourceTagZh: "13.4 节与实验 13-4/13-5 —— 栈与队列综合操作追踪",
      questionEn: String.raw`<p>Suppose we have an initially empty dynamic Stack <code>S</code> and an initially empty dynamic Queue <code>Q</code>. We execute the following sequence of operations:</p>
      <ol>
        <li><code>push(S, 10); push(S, 20); push(S, 30);</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>push(S, 40);</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
      </ol>
      <p>If we now repeatedly call <code>printf("%d ", dequeue(Q));</code> until <code>Q</code> is empty, what exact sequence of numbers is printed?</p>`,
      questionZh: String.raw`<p>假设有一个初始为空的动态栈 <code>S</code> 和一个初始为空的动态队列 <code>Q</code>，依次执行以下操作序列：</p>
      <ol>
        <li><code>push(S, 10); push(S, 20); push(S, 30);</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>push(S, 40);</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
        <li><code>enqueue(Q, pop(S));</code></li>
      </ol>
      <p>现在循环调用 <code>printf("%d ", dequeue(Q));</code> 直到队列 <code>Q</code> 为空，打印出的数字序列是什么？</p>`,
      hintEn: String.raw`Track the top of stack <code>S</code> at each step, and remember that queue <code>Q</code> outputs items in the exact order they were enqueued.`,
      hintZh: String.raw`逐步追踪栈顶元素：每次 <code>pop(S)</code> 弹出的是当前栈顶，而队列 <code>Q</code> 会按入队先后顺序原样输出。`,
      answerShortEn: String.raw`30 20 40 10`,
      answerShortZh: String.raw`30 20 40 10`,
      solutionEn: String.raw`<ul>
        <li>After step 1: Stack <code>S</code> (from top to bottom) is <code>[30, 20, 10]</code>.</li>
        <li>Step 2: <code>pop(S)</code> returns <code>30</code> &rarr; <code>Q</code> has <code>[30]</code>; <code>S</code> has <code>[20, 10]</code>.</li>
        <li>Step 3: <code>pop(S)</code> returns <code>20</code> &rarr; <code>Q</code> has <code>[30, 20]</code>; <code>S</code> has <code>[10]</code>.</li>
        <li>Step 4: <code>push(S, 40)</code> &rarr; <code>S</code> has <code>[40, 10]</code>.</li>
        <li>Step 5: <code>pop(S)</code> returns <code>40</code> &rarr; <code>Q</code> has <code>[30, 20, 40]</code>; <code>S</code> has <code>[10]</code>.</li>
        <li>Step 6: <code>pop(S)</code> returns <code>10</code> &rarr; <code>Q</code> has <code>[30, 20, 40, 10]</code>; <code>S</code> is empty.</li>
      </ul>
      <p>Dequeueing all elements from <code>Q</code> (FIFO) prints: <strong><code>30 20 40 10</code></strong>.</p>`,
      solutionZh: String.raw`<ul>
        <li>第 1 步后：栈 <code>S</code>（从栈顶到栈底）为 <code>[30, 20, 10]</code>。</li>
        <li>第 2 步：<code>pop(S)</code> 弹出栈顶 <code>30</code> 入队 &rarr; <code>Q</code> 为 <code>[30]</code>，<code>S</code> 剩 <code>[20, 10]</code>。</li>
        <li>第 3 步：<code>pop(S)</code> 弹出栈顶 <code>20</code> 入队 &rarr; <code>Q</code> 为 <code>[30, 20]</code>，<code>S</code> 剩 <code>[10]</code>。</li>
        <li>第 4 步：<code>push(S, 40)</code> 压入 40 &rarr; <code>S</code> 变为 <code>[40, 10]</code>。</li>
        <li>第 5 步：<code>pop(S)</code> 弹出栈顶 <code>40</code> 入队 &rarr; <code>Q</code> 为 <code>[30, 20, 40]</code>，<code>S</code> 剩 <code>[10]</code>。</li>
        <li>第 6 步：<code>pop(S)</code> 弹出栈顶 <code>10</code> 入队 &rarr; <code>Q</code> 为 <code>[30, 20, 40, 10]</code>，<code>S</code> 为空。</li>
      </ul>
      <p>由于队列是先进先出（FIFO），依次 <code>dequeue(Q)</code> 打印的结果为：<strong><code>30 20 40 10</code></strong>。</p>`
    },
    {
      id: "c-lang-ch13-q6",
      type: "code",
      difficulty: "medium",
      sourceTagEn: "Section 13.3 Guiding Question — Delete First Matching Node",
      sourceTagZh: "13.3 节引导思考题 —— 删除链表中第一个匹配指定值的节点",
      questionEn: String.raw`<p>Write a function <code>Node *deleteFirstMatch(Node *head, int target)</code> that deletes the <strong>first</strong> node in a singly linked list whose <code>data == target</code>, frees its memory, and returns the (possibly updated) <code>head</code> pointer. If <code>target</code> is not found, the list remains unchanged.</p>`,
      questionZh: String.raw`<p>编写函数 <code>Node *deleteFirstMatch(Node *head, int target)</code>：在单向链表中查找第一个满足 <code>data == target</code> 的节点，将其从链表中摘除并调用 <code>free()</code> 释放内存，最后返回（可能更新后的）头指针 <code>head</code>。若未找到目标值，则原链表保持不变。</p>`,
      hintEn: String.raw`Use two pointers <code>Node *cur = head, *prev = NULL;</code>. Handle <code>prev == NULL</code> (when the matching node is the first node) separately from <code>prev != NULL</code>.`,
      hintZh: String.raw`使用双指针 <code>Node *cur = head, *prev = NULL;</code>。注意区分被删节点是首节点（<code>prev == NULL</code>）与非首节点（<code>prev != NULL</code>）两种情形。`,
      answerShortEn: String.raw`Walk with prev and cur; if prev == NULL update head = cur->next, else prev->next = cur->next; then free(cur).`,
      answerShortZh: String.raw`用 prev 和 cur 遍历；若 prev == NULL 则更新 head = cur->next，否则 prev->next = cur->next；最后 free(cur)。`,
      solutionEn: String.raw`<pre class="code-snippet">typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *deleteFirstMatch(Node *head, int target) {
    Node *cur = head, *prev = NULL;
    while (cur != NULL) {
        if (cur-&gt;data == target) {
            if (prev == NULL) {
                head = cur-&gt;next; /* Deleting the head node */
            } else {
                prev-&gt;next = cur-&gt;next; /* Bypass cur */
            }
            free(cur);
            return head;
        }
        prev = cur;
        cur = cur-&gt;next;
    }
    return head; /* Not found */
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node *deleteFirstMatch(Node *head, int target) {
    Node *cur = head, *prev = NULL;
    while (cur != NULL) {
        if (cur-&gt;data == target) {
            if (prev == NULL) {
                head = cur-&gt;next; /* 删除的是头节点，更新 head */
            } else {
                prev-&gt;next = cur-&gt;next; /* 令前驱节点跨过 cur */
            }
            free(cur);
            return head;
        }
        prev = cur;
        cur = cur-&gt;next;
    }
    return head; /* 未找到目标值，返回原头指针 */
}</pre>`
    },
    {
      id: "c-lang-ch13-q7",
      type: "code",
      difficulty: "hard",
      sourceTagEn: "Classic Exam Problem — In-Place Reversal of a Singly Linked List",
      sourceTagZh: "经典压轴编程题 —— 原地反转单向链表（O(1) 额外空间）",
      questionEn: String.raw`<p>Write a C function <code>Node *reverseList(Node *head)</code> that reverses a singly linked list <strong>in place</strong> in $O(n)$ time and $O(1)$ extra space (without calling <code>malloc</code>), and returns the new head pointer.</p>`,
      questionZh: String.raw`<p>编写 C 函数 <code>Node *reverseList(Node *head)</code>，在 $O(n)$ 时间复杂度和 $O(1)$ 额外空间复杂度下（不分配任何新节点）<strong>原地反转</strong>一条单向链表，并返回反转后的新头指针。</p>`,
      hintEn: String.raw`Maintain three pointers: <code>prev = NULL</code>, <code>cur = head</code>, and <code>next = NULL</code>. Inside the loop, save <code>next = cur-&gt;next</code> before reversing <code>cur-&gt;next = prev</code>!`,
      hintZh: String.raw`维护三个指针：<code>prev = NULL</code>、<code>cur = head</code>、<code>next = NULL</code>。在循环内把 <code>cur-&gt;next</code> 调转指向 <code>prev</code> 之前，务必先用 <code>next = cur-&gt;next</code> 保存原后继节点！`,
      answerShortEn: String.raw`Three-pointer loop: next = cur->next; cur->next = prev; prev = cur; cur = next; return prev;`,
      answerShortZh: String.raw`三指针迭代法：next = cur->next; cur->next = prev; prev = cur; cur = next; 循环结束返回 prev。`,
      solutionEn: String.raw`<pre class="code-snippet">Node *reverseList(Node *head) {
    Node *prev = NULL;
    Node *cur  = head;
    while (cur != NULL) {
        Node *next = cur-&gt;next; /* 1. Save next node */
        cur-&gt;next  = prev;      /* 2. Reverse current link */
        prev       = cur;       /* 3. Advance prev */
        cur        = next;      /* 4. Advance cur */
    }
    return prev; /* prev now points to the new head! */
}</pre>`,
      solutionZh: String.raw`<pre class="code-snippet">Node *reverseList(Node *head) {
    Node *prev = NULL;
    Node *cur  = head;
    while (cur != NULL) {
        Node *next = cur-&gt;next; /* 1. 先保存原后继节点地址 */
        cur-&gt;next  = prev;      /* 2. 将当前节点的指针反转指向前驱 prev */
        prev       = cur;       /* 3. prev 前移一步到 cur */
        cur        = next;      /* 4. cur 前移一步到 next */
    }
    return prev; /* 当 cur 走到 NULL 时，prev 恰好指向原尾节点（即新头节点）！ */
}</pre>`
    }
  ]
};
