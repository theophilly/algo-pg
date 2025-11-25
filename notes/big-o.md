-Big Os-
0(1) Constant time- no loops
0(n) Linear time- for loops while loops
O(n\*1og(n)) Log Liniear- Sorting operations usually
O(2^N) Exponential- recursive algorithms that solve a problem of size N
O(n!) - you are adding a loop for every element.

Big 0 Cheat Sheet:
0(10g N) Logarithmic- usually searching algorithms have log(n) if they are sorted (Binary Search) (not on ha
0(n~2) Quadratic- every element in a collection needs to be compared to ever other element. Two nested loops
**Iterating through half a collection is still o(n)
**Two separate collections: 0(a + b)

-What can cause time in a function?-
Operations (+, -, \*, /)
Comparisons (<, ›, ==)
Looping (for, while)
Outside Function call (function())

-What causes Space complexity?-
Variables
Data Structures
Function Call
Allocations

-Rule Book-
Rule 1: Always worst Case
Rule 2: Remove Constants
Rule 3: Different inputs should have different variables. O(a+b). A and B arrays nested would be o(a\*b)

- for steps in order

* for nested steps
  Rule 4: Drop Non-dominant
