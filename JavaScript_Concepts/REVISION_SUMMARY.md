# JavaScript Concepts — Revision Summary

## Key Concepts

### Objects
| Concept | Syntax | Notes |
|---|---|---|
| Create object | `const obj = { key: value }` | Preferred over `new Object()` |
| Dot access | `obj.key` | Valid identifiers only |
| Bracket access | `obj["key with space"]` | Dynamic/special keys |
| Nested access | `obj.a.b.c` | Chain dot notation |
| Shallow clone | `{ ...obj }` | Spread operator |
| Deep clone | `structuredClone(obj)` | ES2022+; use JSON trick for older env |
| All keys | `Object.keys(obj)` | Returns array of strings |
| All values | `Object.values(obj)` | Returns array of values |
| All entries | `Object.entries(obj)` | Returns `[[k,v], ...]` |
| Check key exists | `"key" in obj` | Also checks prototype chain |
| Own key only | `obj.hasOwnProperty("key")` | Safer check |
| Delete key | `delete obj.key` | Returns true |
| Freeze object | `Object.freeze(obj)` | Immutable; no add/edit/delete |

### Prototypes & `this`
- Every object has `[[Prototype]]` — forms the **prototype chain**
- `this` inside a method refers to the calling object
- Arrow functions do NOT bind their own `this` — avoid as methods

### Destructuring
```js
const { firstName, lastName } = book.author;
const { x: xPos, y: yPos } = point;          // rename while destructuring
const { a = 10 } = obj;                       // default value
```

### Computed Property Names
```js
const key = "name";
const obj = { [key]: "Alice" };  // { name: "Alice" }
```

### Optional Chaining (ES2020)
```js
const city = user?.address?.city;  // undefined instead of TypeError
```

### Nullish Coalescing (ES2020)
```js
const name = user.name ?? "Anonymous";  // only falls back on null/undefined
```

---

## Important Patterns for Interviews

1. **Group by / Frequency Map** — `{}` as a hash map counter
2. **Memoization** — cache results in an object/Map
3. **Adjacency List** — `{ node: [neighbors] }` for graphs
4. **Trie** — nested objects `{}` as children map
5. **Config / Options object** — pass single options object instead of many params

---

## Common Interview Questions

| # | Question | Difficulty |
|---|---|---|
| 1 | Deep clone an object without JSON | Medium |
| 2 | Flatten a deeply nested object | Medium |
| 3 | Implement `Object.assign` manually | Easy |
| 4 | What is the difference between `==` and `===` for objects? | Easy |
| 5 | How does prototype chain work? | Medium |
| 6 | Difference between `null` and `undefined` | Easy |
| 7 | Implement a simple EventEmitter using objects | Medium |
| 8 | How to check if two objects are deeply equal? | Medium |
| 9 | What does `Object.freeze` do? Can nested objects be mutated? | Medium |
| 10 | Explain `var`, `let`, `const` scoping differences | Easy |

---

## Files in This Folder

| File | Topic | Difficulty |
|---|---|---|
| `JS_Objects_Fundamentals_Beginner.js` | Object literals, nested objects, key rules | Beginner |

> Add new files here as you practice.
