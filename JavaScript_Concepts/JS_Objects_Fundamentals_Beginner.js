// ============================================================
// TOPIC     : JavaScript Objects - Fundamentals
// DIFFICULTY: Beginner
// PATTERN   : Object Literal, Nested Objects, Key Naming Rules
// APPROACH  : Single Pass (no brute/optimal — conceptual file)
// TIME      : O(1) access per property
// SPACE     : O(n) where n = number of properties
// ============================================================

// --- 1. Empty object ---
let empty = {};

// --- 2. Simple object with primitive values ---
let point = {
    x: 0,
    y: 0
};

// --- 3. Derived object (copy + modify) ---
//  Use object spread in modern JS: { ...point, y: point.y + 1 }
let p2 = {
    x: point.x,
    y: point.y + 1  // creates new object; does NOT mutate `point`
};

// --- 4. Object with special keys ---
let book = {
    "main title": "JavaScript Basics",  // keys with spaces MUST be quoted
    "sub-title": "Deep Dive",           // keys with hyphens MUST be quoted
    for: "all audiences",               // reserved keywords are allowed as keys
    author: {
        firstName: "John",              // nested object — accessed via dot chain
        lastName: "Doe"
    }
};

// --- 5. Accessing nested properties ---
// Dot notation: obj.key.nestedKey  (use when key is a valid identifier)
console.log(book.author.firstName + " " + book.author.lastName); // "John Doe"

// Bracket notation: obj["key"]  (use when key has spaces / is dynamic)
console.log(book["main title"]);  // "JavaScript Basics"

// ============================================================
// INTERVIEW TIPS:
//  - Dot vs Bracket notation: prefer dot; use bracket for dynamic/special keys
//  - Object.keys(obj)  → array of keys
//  - Object.values(obj) → array of values
//  - Object.entries(obj) → array of [key, value] pairs
//  - Spread to clone: const copy = { ...original }  (shallow copy)
//  - Deep clone: structuredClone(obj) or JSON.parse(JSON.stringify(obj))
// ============================================================
