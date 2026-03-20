# Top 50 Interview Questions — Quick Revision Index

> These are the highest-frequency problems asked at top tech companies (FAANG, startups).
> Solve all of these before your interview. Mark checkboxes as you practice.

---

## Arrays & Strings (10)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 1 | Two Sum | HashMap | Easy | [ ] |
| 2 | Best Time to Buy & Sell Stock | Sliding Window | Easy | [ ] |
| 3 | Maximum Subarray (Kadane's) | DP / Greedy | Easy | [ ] |
| 4 | Product of Array Except Self | Prefix/Suffix | Medium | [ ] |
| 5 | Longest Substring Without Repeating | Sliding Window + Set | Medium | [ ] |
| 6 | Trapping Rain Water | Two Pointers / Stack | Hard | [ ] |
| 7 | Merge Intervals | Sort + Greedy | Medium | [ ] |
| 8 | Rotate Array | Reverse trick | Medium | [ ] |
| 9 | Valid Anagram | Sort / HashMap | Easy | [ ] |
| 10 | 3Sum | Two Pointers + Sort | Medium | [ ] |

---

## Linked List (5)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 11 | Reverse Linked List | Iterative / Recursive | Easy | [ ] |
| 12 | Detect Cycle (Floyd's) | Fast & Slow Pointers | Easy | [ ] |
| 13 | Merge Two Sorted Lists | Two Pointers | Easy | [ ] |
| 14 | LRU Cache | HashMap + Doubly Linked List | Hard | [ ] |
| 15 | Remove Nth Node From End | Two Pointers | Medium | [ ] |

---

## Stack & Queue (4)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 16 | Valid Parentheses | Stack | Easy | [ ] |
| 17 | Daily Temperatures | Monotonic Stack | Medium | [ ] |
| 18 | Min Stack | Auxiliary Stack | Medium | [ ] |
| 19 | Sliding Window Maximum | Deque | Hard | [ ] |

---

## Trees (8)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 20 | Maximum Depth of Binary Tree | DFS | Easy | [ ] |
| 21 | Invert Binary Tree | DFS | Easy | [ ] |
| 22 | Level Order Traversal | BFS | Medium | [ ] |
| 23 | Validate BST | Inorder / Bounds | Medium | [ ] |
| 24 | Lowest Common Ancestor | DFS | Medium | [ ] |
| 25 | Diameter of Binary Tree | DFS | Easy | [ ] |
| 26 | Kth Smallest in BST | Inorder | Medium | [ ] |
| 27 | Serialize & Deserialize Binary Tree | BFS/DFS | Hard | [ ] |

---

## Graphs (5)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 28 | Number of Islands | BFS/DFS | Medium | [ ] |
| 29 | Clone Graph | BFS + HashMap | Medium | [ ] |
| 30 | Course Schedule (Cycle in DAG) | Topological Sort | Medium | [ ] |
| 31 | Pacific Atlantic Water Flow | Multi-source BFS | Medium | [ ] |
| 32 | Word Ladder | BFS | Hard | [ ] |

---

## Dynamic Programming (8)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 33 | Climbing Stairs | Linear DP | Easy | [ ] |
| 34 | House Robber | Linear DP | Medium | [ ] |
| 35 | Coin Change | Unbounded Knapsack | Medium | [ ] |
| 36 | Longest Common Subsequence | 2D DP | Medium | [ ] |
| 37 | Longest Increasing Subsequence | Binary Search + DP | Medium | [ ] |
| 38 | Word Break | DP + Set | Medium | [ ] |
| 39 | Edit Distance | 2D DP | Hard | [ ] |
| 40 | 0/1 Knapsack | DP table | Medium | [ ] |

---

## Recursion & Backtracking (4)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 41 | Subsets | Backtracking | Medium | [ ] |
| 42 | Permutations | Backtracking + swap | Medium | [ ] |
| 43 | Combination Sum | Backtracking | Medium | [ ] |
| 44 | N-Queens | Backtracking + pruning | Hard | [ ] |

---

## Heap & Greedy (4)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 45 | Kth Largest Element | Min-Heap of size k | Medium | [ ] |
| 46 | Top K Frequent Elements | Max-Heap / Bucket | Medium | [ ] |
| 47 | Merge K Sorted Lists | Min-Heap | Hard | [ ] |
| 48 | Find Median from Data Stream | Two Heaps | Hard | [ ] |

---

## Binary Search (2)

| # | Problem | Pattern | Difficulty | Status |
|---|---|---|---|---|
| 49 | Search in Rotated Sorted Array | Binary Search | Medium | [ ] |
| 50 | Find Minimum in Rotated Sorted Array | Binary Search | Medium | [ ] |

---

## How to Use This File

1. **First pass** (Days 1-3): Solve Easy problems cold (no hints)
2. **Second pass** (Days 4-7): Attempt Mediums, reference REVISION_SUMMARY if stuck
3. **Third pass** (Days 8-10): Hard problems + timed practice (20-25 min/problem)
4. **Final day**: Re-read all REVISION_SUMMARY files; skim solutions for all 50

### Solving Strategy Per Problem
```
1. Understand input/output (2 min)
2. Think brute force first — state it out loud
3. Optimize: what's the bottleneck? Can we use a better DS?
4. Code the optimal solution
5. Test: empty input, single element, duplicates, large input
```

---

## Folder for Practice Files

As you solve each problem, add the file here:
`Top_50_Interview_Questions/<Number>_<ProblemName>_<Approach>_<Difficulty>.js`

Example: `01_TwoSum_HashMap_Easy.js`
