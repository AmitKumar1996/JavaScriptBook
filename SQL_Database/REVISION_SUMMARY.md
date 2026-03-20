# SQL & Database — Revision Summary

## SQL Query Execution Order

```
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT
```
**Critical**: `WHERE` filters rows BEFORE aggregation; `HAVING` filters AFTER.

---

## Joins Cheat Sheet

```sql
-- INNER JOIN: only matching rows in BOTH tables
SELECT * FROM A INNER JOIN B ON A.id = B.a_id;

-- LEFT JOIN: all rows from A, matching from B (NULL if no match)
SELECT * FROM A LEFT JOIN B ON A.id = B.a_id;

-- RIGHT JOIN: all rows from B, matching from A
SELECT * FROM A RIGHT JOIN B ON A.id = B.a_id;

-- FULL OUTER JOIN: all rows from both (NULL where no match)
SELECT * FROM A FULL OUTER JOIN B ON A.id = B.a_id;

-- SELF JOIN: join table to itself (e.g., employee → manager)
SELECT e.name, m.name AS manager
FROM employees e JOIN employees m ON e.manager_id = m.id;

-- CROSS JOIN: cartesian product (every row with every row)
SELECT * FROM A CROSS JOIN B;
```

---

## Aggregation Functions

| Function | Use |
|---|---|
| `COUNT(*)` | All rows including NULLs |
| `COUNT(col)` | Non-NULL values only |
| `SUM(col)` | Total |
| `AVG(col)` | Average (ignores NULLs) |
| `MAX(col)` / `MIN(col)` | Extremes |
| `GROUP_CONCAT(col)` | MySQL — concatenate group values |

---

## Window Functions (Very Common in Interviews)

```sql
-- ROW_NUMBER: unique rank per partition
ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)

-- RANK: same rank for ties, gaps after
RANK() OVER (ORDER BY salary DESC)

-- DENSE_RANK: same rank for ties, NO gaps
DENSE_RANK() OVER (ORDER BY salary DESC)

-- LEAD / LAG: access next/previous row value
LAG(salary, 1) OVER (PARTITION BY dept ORDER BY date)

-- Running total
SUM(amount) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING)
```

---

## Subqueries vs CTEs

```sql
-- Subquery (inline)
SELECT * FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);

-- CTE (Common Table Expression) — cleaner, reusable
WITH avg_sal AS (
    SELECT AVG(salary) AS avg FROM employees
)
SELECT * FROM employees, avg_sal WHERE salary > avg;
```

---

## Indexing

| Type | Best For |
|---|---|
| B-Tree Index (default) | Range queries, ORDER BY, WHERE with `=`, `<`, `>` |
| Hash Index | Exact equality only |
| Composite Index | Multi-column queries (leftmost prefix rule) |
| Full-Text Index | `LIKE '%text%'` searches |
| Covering Index | Query satisfied entirely from index |

**When NOT to index**: small tables, columns with few distinct values, write-heavy tables.

---

## ACID Properties

| Property | Meaning |
|---|---|
| Atomicity | All or nothing — no partial updates |
| Consistency | DB moves from valid state to valid state |
| Isolation | Concurrent transactions don't interfere |
| Durability | Committed data survives crashes |

---

## Common Interview Problems

| # | Problem | Key Concept |
|---|---|---|
| 1 | Find 2nd highest salary | `LIMIT/OFFSET` or window function |
| 2 | Find duplicates in a table | `GROUP BY` + `HAVING COUNT > 1` |
| 3 | Employees earning more than manager | Self JOIN |
| 4 | Customers with no orders | `LEFT JOIN` + `WHERE IS NULL` |
| 5 | Running total / moving avg | Window functions |
| 6 | Top N per group | `ROW_NUMBER() PARTITION BY` |
| 7 | Consecutive login days | `LAG()` + date diff |
| 8 | Pivot table | `CASE WHEN` aggregation |
| 9 | Delete duplicates keeping one | CTE + `ROW_NUMBER()` |
| 10 | Explain query plan | `EXPLAIN` / `EXPLAIN ANALYZE` |

### Find 2nd Highest Salary (3 ways)
```sql
-- Method 1: Subquery
SELECT MAX(salary) FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Method 2: LIMIT/OFFSET
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC LIMIT 1 OFFSET 1;

-- Method 3: Window function (most versatile — Nth highest)
SELECT salary FROM (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
) t WHERE rnk = 2;
```

---

## Files in This Folder

> Add SQL practice files here. Follow naming:
> `SQL_<Topic>_<Problem>_<Difficulty>.sql`
> Example: `SQL_WindowFunctions_NthHighestSalary_Medium.sql`
