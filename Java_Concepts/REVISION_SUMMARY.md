# Java Concepts — Revision Summary

## Core OOP Pillars

| Pillar | One-Line Definition | Interview Question |
|---|---|---|
| Encapsulation | Bundle data + methods; expose via getters/setters | Why use private fields? |
| Inheritance | Child class inherits parent's state & behavior | `extends` vs `implements`? |
| Polymorphism | Same method name, different behavior | Overloading vs overriding? |
| Abstraction | Hide implementation, expose interface | Abstract class vs Interface? |

---

## Abstract Class vs Interface

| | Abstract Class | Interface |
|---|---|---|
| Fields | Any type | `public static final` only |
| Methods | Abstract + concrete | Abstract (default since Java 8) |
| Constructors | Yes | No |
| Multiple inheritance | No | Yes (multiple interfaces) |
| Use when | Shared base implementation | Define a contract |

---

## Collections Framework Cheat Sheet

| Collection | Internal | Order | Duplicates | Null | Thread-safe? |
|---|---|---|---|---|---|
| ArrayList | Dynamic Array | Insertion | Yes | Yes | No |
| LinkedList | DLL | Insertion | Yes | Yes | No |
| HashSet | HashMap | None | No | One null | No |
| LinkedHashSet | HashMap + DLL | Insertion | No | One null | No |
| TreeSet | Red-Black Tree | Sorted | No | No | No |
| HashMap | Array + LL/Tree | None | Keys: No | One null key | No |
| LinkedHashMap | HashMap + DLL | Insertion | Keys: No | Yes | No |
| TreeMap | Red-Black Tree | Sorted by key | Keys: No | No | No |
| PriorityQueue | Min-Heap | Priority | Yes | No | No |
| ArrayDeque | Circular Array | Insertion | Yes | No | No |

---

## String in Java

- `String` is **immutable** — every modification creates a new object
- `StringBuilder` (not thread-safe) / `StringBuffer` (thread-safe) for mutable strings
- `==` compares references; `.equals()` compares content
- String Pool: literals are interned; `new String()` bypasses pool

```java
// Key String methods
str.length()          // length
str.charAt(i)         // char at index
str.substring(i, j)   // [i, j)
str.indexOf("x")      // first occurrence
str.contains("x")     // boolean
str.toCharArray()     // char[]
str.split(" ")        // String[]
str.trim()            // remove leading/trailing whitespace
str.toLowerCase() / toUpperCase()
String.valueOf(42)    // int → String
Integer.parseInt("42") // String → int
```

---

## Exception Handling

- **Checked**: must handle or declare (`IOException`, `SQLException`)
- **Unchecked (RuntimeException)**: `NullPointerException`, `ArrayIndexOutOfBoundsException`
- `finally` block always executes (even after `return`)
- `try-with-resources`: auto-closes `AutoCloseable` resources

---

## Java 8+ Features

| Feature | Example |
|---|---|
| Lambda | `(a, b) -> a + b` |
| Stream API | `list.stream().filter().map().collect()` |
| Optional | `Optional.ofNullable(val).orElse(default)` |
| Default methods | Interface methods with implementation |
| Method reference | `String::toLowerCase` |
| `var` (Java 10) | `var list = new ArrayList<String>()` |
| Records (Java 16) | `record Point(int x, int y) {}` |

### Stream Cheat Sheet
```java
list.stream()
    .filter(x -> x > 0)          // intermediate
    .map(x -> x * 2)             // intermediate
    .sorted()                     // intermediate
    .distinct()                   // intermediate
    .limit(5)                     // intermediate
    .collect(Collectors.toList()) // terminal
    .forEach(System.out::println) // terminal
    .reduce(0, Integer::sum)      // terminal → single value
    .count()                      // terminal → long
```

---

## Multithreading Essentials

- `synchronized` — mutual exclusion on a method or block
- `volatile` — ensures visibility across threads (no caching)
- `ReentrantLock` — explicit lock/unlock with try-finally
- `ExecutorService` — thread pool management
- `CountDownLatch` / `CyclicBarrier` — thread coordination

**Deadlock conditions** (all 4 must hold): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait

---

## Common Interview Questions

| # | Question | Key Concept |
|---|---|---|
| 1 | Why is String immutable? | Security, thread-safety, string pool |
| 2 | `HashMap` internal working | Hash → bucket → linked list/tree (Java 8+) |
| 3 | `==` vs `.equals()` vs `hashCode()` | Contract: equal objects MUST have equal hash |
| 4 | Checked vs Unchecked exceptions | Compile-time vs runtime |
| 5 | What is the Java Memory Model? | Stack (primitives, refs) vs Heap (objects) |
| 6 | Explain GC and types | Minor/Major GC, G1, ZGC |
| 7 | Abstract class vs Interface | See table above |
| 8 | What is `final` keyword? | Variable (constant), method (no override), class (no extend) |
| 9 | Fail-fast vs Fail-safe iterators | `ArrayList` (fail-fast) vs `CopyOnWriteArrayList` (fail-safe) |
| 10 | Explain SOLID principles | SRP, OCP, LSP, ISP, DIP |

---

## Files in This Folder

> Add Java practice files here. Follow naming:
> `Java_<Topic>_<Concept>_<Difficulty>.java`
> Example: `Java_Collections_HashMap_Medium.java`
