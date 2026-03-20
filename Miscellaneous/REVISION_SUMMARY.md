# Miscellaneous — Revision Summary

## Bit Manipulation

| Operation | Syntax | Use |
|---|---|---|
| AND | `a & b` | Check/clear bit |
| OR | `a \| b` | Set bit |
| XOR | `a ^ b` | Toggle bit; a^a=0; a^0=a |
| NOT | `~a` | Flip all bits |
| Left shift | `a << k` | Multiply by 2^k |
| Right shift | `a >> k` | Divide by 2^k |

### Key Tricks
```js
n & (n-1)   // remove lowest set bit (count set bits, check power of 2)
n & (-n)    // isolate lowest set bit
n ^ n = 0   // cancel duplicates (find single number)
```

### Must-Know Problems
| Problem | Trick | Difficulty |
|---|---|---|
| Single Number | XOR all elements | Easy |
| Number of 1 Bits | `n & (n-1)` loop | Easy |
| Power of Two | `n > 0 && (n & n-1) == 0` | Easy |
| Reverse Bits | Shift + OR | Easy |
| Missing Number | XOR 0..n with array | Easy |

---

## Math & Number Theory

| Concept | Algorithm | Time |
|---|---|---|
| GCD | Euclidean: `gcd(a,b) = gcd(b, a%b)` | O(log min) |
| LCM | `(a * b) / gcd(a,b)` | O(log min) |
| Prime check | Trial division up to √n | O(√n) |
| All primes to N | Sieve of Eratosthenes | O(n log log n) |
| Fast power | Exponentiation by squaring | O(log n) |

---

## Two Pointers & Sliding Window Quick Reference

```
Two Pointers (opposite ends)    → sorted array problems, palindromes
Two Pointers (same direction)   → remove duplicates, slow/fast
Sliding Window (fixed)          → max sum of k elements
Sliding Window (variable)       → longest substring with condition
```

---

## Complexity Classes

| Notation | Name | Example |
|---|---|---|
| O(1) | Constant | HashMap lookup |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Linear scan |
| O(n log n) | Linearithmic | Merge sort |
| O(n²) | Quadratic | Nested loops |
| O(2^n) | Exponential | Subset enumeration |
| O(n!) | Factorial | Permutations |

---

## Behavioral / HR Prep (STAR format)

**S**ituation → **T**ask → **A**ction → **R**esult

### Common Questions
1. Tell me about yourself (2-min pitch)
2. Greatest strength / weakness
3. A time you failed — what did you learn?
4. Conflict with a team member
5. Most challenging technical problem you solved
6. Why this company?
7. Where do you see yourself in 5 years?

---

## Files in This Folder

> Anything that doesn't fit other categories. Follow naming:
> `Misc_<Topic>_<Problem>_<Difficulty>.js`
