# Data Structures — Revision Summary

## Complexity Cheat Sheet

| Structure | Access | Search | Insert | Delete | Space |
|---|---|---|---|---|---|
| Array | O(1) | O(n) | O(n) | O(n) | O(n) |
| Linked List | O(n) | O(n) | O(1) head | O(1) known | O(n) |
| Stack | O(n) | O(n) | O(1) | O(1) | O(n) |
| Queue | O(n) | O(n) | O(1) | O(1) | O(n) |
| Hash Map | - | O(1) avg | O(1) avg | O(1) avg | O(n) |
| BST (balanced) | O(log n) | O(log n) | O(log n) | O(log n) | O(n) |
| Heap (Min/Max) | O(1) top | O(n) | O(log n) | O(log n) | O(n) |
| Graph (adj list) | O(1) | O(V+E) | O(1) | O(E) | O(V+E) |

---

## Arrays

### Key Patterns
- **Two Pointers** — opposite ends, same direction (slow/fast)
- **Sliding Window** — fixed or variable size
- **Prefix Sum** — precompute cumulative sums for range queries
- **Kadane's Algorithm** — max subarray sum in O(n)

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Two Sum | HashMap | Easy |
| Best Time to Buy/Sell Stock | Sliding Window | Easy |
| Maximum Subarray | Kadane's | Medium |
| Product of Array Except Self | Prefix/Suffix product | Medium |
| Trapping Rain Water | Two Pointers / Stack | Hard |
| Merge Intervals | Sort + Greedy | Medium |
| Rotate Array | Reverse trick | Medium |
| Find Duplicate Number | Floyd's cycle | Medium |

---

## Linked List

### Key Patterns
- **Fast & Slow Pointers** — cycle detection, middle node
- **Reverse in-place** — `prev, curr, next` trio
- **Dummy head node** — simplifies edge cases

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Reverse Linked List | Iterative / Recursive | Easy |
| Detect Cycle | Fast & Slow | Easy |
| Merge Two Sorted Lists | Two Pointers | Easy |
| LRU Cache | HashMap + DLL | Hard |
| Add Two Numbers | Carry simulation | Medium |
| Find Middle Node | Fast & Slow | Easy |

---

## Stack & Queue

### Key Patterns
- **Monotonic Stack** — next greater/smaller element
- **Min Stack** — auxiliary stack for O(1) min
- **BFS with Queue** — level-order traversal

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Valid Parentheses | Stack | Easy |
| Daily Temperatures | Monotonic Stack | Medium |
| Next Greater Element | Monotonic Stack | Medium |
| Implement Queue using Stacks | Two stacks | Easy |
| Sliding Window Maximum | Deque | Hard |

---

## Trees

### Traversals
- **Inorder** (L-Root-R) → sorted output for BST
- **Preorder** (Root-L-R) → serialize/reconstruct
- **Postorder** (L-R-Root) → delete tree, evaluate expression
- **Level Order** → BFS with queue

### Key Patterns
- **DFS** (recursive or stack) — path problems
- **BFS** (queue) — level-by-level, shortest path in unweighted
- **Height/Depth** — recursion, return max(left, right) + 1

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Max Depth of Binary Tree | DFS | Easy |
| Invert Binary Tree | DFS | Easy |
| Diameter of Binary Tree | DFS, track max | Easy |
| Lowest Common Ancestor | DFS | Medium |
| Binary Tree Level Order | BFS | Medium |
| Validate BST | Inorder / bounds | Medium |
| Serialize & Deserialize BT | BFS/DFS | Hard |
| Kth Smallest in BST | Inorder | Medium |

---

## Graphs

### Representations
- **Adjacency List** — `Map<Node, List<Node>>` — sparse graphs
- **Adjacency Matrix** — `int[][]` — dense graphs, O(1) edge check

### Algorithms
| Algorithm | Use Case | Time | Space |
|---|---|---|---|
| BFS | Shortest path (unweighted) | O(V+E) | O(V) |
| DFS | Connected components, cycles | O(V+E) | O(V) |
| Dijkstra | Shortest path (weighted, non-neg) | O(E log V) | O(V) |
| Topological Sort | DAG ordering | O(V+E) | O(V) |
| Union-Find | Connected components, cycle detection | O(α(n)) | O(V) |

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Number of Islands | BFS/DFS | Medium |
| Clone Graph | BFS + HashMap | Medium |
| Course Schedule | Topo Sort / Cycle detect | Medium |
| Pacific Atlantic Water Flow | Multi-source BFS | Medium |
| Word Ladder | BFS | Hard |
| Alien Dictionary | Topo Sort | Hard |

---

## Heap (Priority Queue)

### Key Facts
- Min-Heap: parent ≤ children; root = minimum
- Max-Heap: parent ≥ children; root = maximum
- Insert & delete: O(log n); peek: O(1)

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Kth Largest Element | Min-Heap of size k | Medium |
| Top K Frequent Elements | Max-Heap / bucket sort | Medium |
| Merge K Sorted Lists | Min-Heap | Hard |
| Find Median from Data Stream | Two Heaps | Hard |
| Task Scheduler | Max-Heap + cooldown | Medium |

---

## Files in This Folder

> Add problem files here as you practice. Follow naming:
> `<SubTopic>_<ProblemName>_<Approach>_<Difficulty>.js`
> Example: `Array_TwoSum_HashMap_Easy.js`
