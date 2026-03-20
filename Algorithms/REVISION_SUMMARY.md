# Algorithms — Revision Summary

## Sorting Algorithms

| Algorithm | Best | Avg | Worst | Space | Stable? |
|---|---|---|---|---|---|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting Sort | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |
| Radix Sort | O(nk) | O(nk) | O(nk) | O(n+k) | Yes |

**Rule of thumb**: Use Merge Sort for stability, Quick Sort for in-place speed (avg), Counting/Radix for bounded integers.

---

## Searching

| Algorithm | Time | Space | Requirement |
|---|---|---|---|
| Linear Search | O(n) | O(1) | None |
| Binary Search | O(log n) | O(1) | Sorted array |
| BFS | O(V+E) | O(V) | Graph/Tree |
| DFS | O(V+E) | O(V) | Graph/Tree |

### Binary Search Template
```js
let lo = 0, hi = arr.length - 1;
while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);  // avoid overflow
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
return -1;
```

### Binary Search on Answer (Search Space)
- Use when: "find min/max X such that condition holds"
- Template: replace `arr[mid]` with `condition(mid)`

---

## Recursion & Backtracking

### Recursion Template
```
f(n) = base case | f(smaller problem)
```
- Always define: (1) base case, (2) recursive case, (3) what function returns

### Backtracking Template
```js
function backtrack(start, current, result) {
    if (goal reached) { result.push([...current]); return; }
    for (let i = start; i < choices.length; i++) {
        current.push(choices[i]);          // choose
        backtrack(i + 1, current, result); // explore
        current.pop();                     // un-choose
    }
}
```

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Subsets | Backtrack | Medium |
| Permutations | Backtrack + swap | Medium |
| Combination Sum | Backtrack | Medium |
| N-Queens | Backtrack + pruning | Hard |
| Word Search | DFS + backtrack | Medium |
| Palindrome Partitioning | Backtrack + DP | Medium |

---

## Dynamic Programming

### Framework (4 Steps)
1. **Define state**: `dp[i]` = answer for subproblem i
2. **Recurrence**: how to compute `dp[i]` from smaller states
3. **Base cases**: smallest valid inputs
4. **Order**: bottom-up (tabulation) or top-down (memoization)

### Patterns
| Pattern | Example Problems |
|---|---|
| Linear DP | Climbing Stairs, House Robber, Fibonacci |
| Knapsack (0/1) | Partition Equal Subset, Target Sum |
| Unbounded Knapsack | Coin Change, Perfect Squares |
| LCS / LIS | Longest Common Subsequence, Increasing Subsequence |
| Matrix DP | Unique Paths, Minimum Path Sum |
| Interval DP | Burst Balloons, Matrix Chain Multiplication |
| State Machine | Stock Buy/Sell with cooldown |

### Must-Know Problems
| Problem | Pattern | Difficulty |
|---|---|---|
| Climbing Stairs | Linear DP | Easy |
| Coin Change | Unbounded Knapsack | Medium |
| Longest Common Subsequence | 2D DP | Medium |
| Longest Increasing Subsequence | Binary Search + DP | Medium |
| 0/1 Knapsack | DP table | Medium |
| Edit Distance | 2D DP | Hard |
| Word Break | DP + Trie | Medium |
| Partition Equal Subset Sum | Knapsack | Medium |

---

## Greedy

### When to Use
- Locally optimal choice → globally optimal solution
- Problems with optimal substructure WITHOUT overlapping subproblems

### Must-Know Problems
| Problem | Greedy Insight | Difficulty |
|---|---|---|
| Jump Game | Track max reachable index | Medium |
| Gas Station | Net gas must be ≥ 0 | Medium |
| Merge Intervals | Sort by start, extend end | Medium |
| Activity Selection | Sort by end time | Medium |
| Huffman Encoding | Min-Heap of frequencies | Medium |
| Minimum Spanning Tree | Kruskal (sort edges) / Prim | Medium |

---

## Files in This Folder

> Add problem files here as you practice. Follow naming:
> `<SubTopic>_<ProblemName>_<Approach>_<Difficulty>.js`
> Example: `DP_CoinChange_Tabulation_Medium.js`
