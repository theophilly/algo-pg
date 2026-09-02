🧭 **Introduction to the Sliding Window Pattern**

The **sliding window** pattern is a powerful algorithmic technique used to efficiently solve problems
that involve a contiguous subset of an array or string that must satisfy some condition
(_sum_, _length_, _uniqueness_, _maximum/minimum_, etc.).

It is primarily used to reduce time complexity from **O(N²)** (brute force over all subarrays)
down to **O(N)** by moving two pointers in a controlled way.

---

## 🔍 What is a "Window"?

A **window** is simply a **contiguous** subarray or substring defined by two pointers:

- `L` – the left boundary (start index)
- `R` – the right boundary (end index)

The pointers only move **forward** (left to right), which is why the total work is O(N):  
each index is visited at most a constant number of times.

There are two common styles:

- **Fixed-size window** – the window has a constant length (e.g., “max sum of any subarray of size `k`”).  
  You advance `R`, and move `L` when the window grows beyond size `k`.

- **Variable-size window** – the window grows and shrinks based on a condition (e.g., “smallest subarray with sum ≥ target”).  
  You expand with `R` and shrink with `L` while keeping the condition satisfied.

> **Golden rule:** the `while` loop is only used to **shrink** a window that is **already valid**.

🎯 **Super Simple Template (Variable Window)**

```text
left = 0

for right in range(len(s)):
    include s[right] in window

    while window is valid:
        update answer
        exclude s[left] from window
        left += 1
```

---

## 💡 Example 1: Minimum-Length Subarray with Sum ≥ Target (Shrink Logic)

**Problem:**  
Given an array of **positive integers** `nums` and a number `target`,  
find the **minimal length** of a contiguous subarray such that the sum is **greater than or equal** to `target`.  
If there is no such subarray, return `0`.

```text
Input:  nums   = [2, 3, 1, 2, 4, 3]
        target = 7

Goal:   Find smallest window where sum >= 7.
Answer: 2  (subarray [4, 3])
```

### Pattern: Expand Right, Then Shrink Left

High-level steps:

1. Initialize:
   - `L = 0`
   - `windowSum = 0`
   - `minLength = Infinity`
2. Move `R` from `0` to `nums.length - 1`:
   - Add `nums[R]` to `windowSum`.
   - While `windowSum >= target`:
     - Update `minLength = min(minLength, R - L + 1)`.
     - Shrink the window from the left: subtract `nums[L]` from `windowSum`, then increment `L`.
3. After the loop:
   - If `minLength` is still `Infinity`, return `0`; otherwise return `minLength`.

This is a **classic variable-size sliding window**:

- `R` moves right **once** to expand the window.
- `L` moves right **as needed** to shrink the window while keeping the sum condition.
- Total complexity: **O(N)** time, **O(1)** extra space (just a few variables).

---

## 📋 Step-by-Step Trace for `nums = [2, 3, 1, 2, 4, 3]`, `target = 7`

The goal is to find the **minimum length** subarray with sum `>= 7`.

| Step | Window (`nums[L...R]`) | Sum    | Valid? (`>= 7`) | Action                                             |
| :--- | :--------------------- | :----- | :-------------- | :------------------------------------------------- |
| 1    | `[2]`                  | 2      | No              | Expand `R`                                         |
| 2    | `[2, 3]`               | 5      | No              | Expand `R`                                         |
| 3    | `[2, 3, 1]`            | 6      | No              | Expand `R`                                         |
| 4    | `[2, 3, 1, 2]`         | **8**  | **YES**         | **Record length (4)**. Now shrink `L`.             |
| 5    | `[3, 1, 2]`            | 6      | No              | Removed `2`. Sum < 7 → stop shrinking, expand `R`. |
| 6    | `[3, 1, 2, 4]`         | **10** | **YES**         | Valid → shrink `L` to see if we can do better.     |
| 7    | `[1, 2, 4]`            | **7**  | **YES**         | **Record length (3)** (better than 4). Shrink `L`. |
| 8    | `[2, 4]`               | 6      | No              | Removed `1`. Sum < 7 → stop shrinking, expand `R`. |
| 9    | `[2, 4, 3]`            | **9**  | **YES**         | Valid → shrink `L`.                                |
| 10   | `[4, 3]`               | **7**  | **YES**         | **Record length (2)** (best so far). Shrink `L`.   |
| 11   | `[3]`                  | 3      | No              | Removed `4`. Sum < 7 and `R` at end → done.        |

### Key Takeaways from the Trace

1. **Shrinking while still valid finds smaller windows.**

   - At step 6, the window `[3, 1, 2, 4]` has sum 10 (valid).
   - Shrinking to `[1, 2, 4]` keeps sum 7 (still valid) and reduces length from 4 to 3.

2. **We always try to shrink after becoming valid.**

   - Once `windowSum >= target`, we repeatedly move `L` right to see how small the window can be while remaining valid.

3. **The final answer comes from the best (smallest) valid window seen.**
   - The smallest valid window in this trace is `[4, 3]` with length **2**, so the algorithm returns `2`.

---

## 🧪 Sliding Window Practice Questions

Use these to strengthen your sliding window intuition. Try to solve each from scratch within the suggested time, then refactor.

1. **Maximum Sum Subarray of Size K**

   - **Prompt:** Given an array of integers `nums` and an integer `k`, find the maximum sum of any contiguous subarray of size `k`.
   - **Hint:** Fixed-size window; maintain a rolling sum as you slide.
   - **Example:** `nums = [2, 1, 5, 1, 3, 2]`, `k = 3` → output `9` (subarray `[5, 1, 3]`).
   - ⏱ **Suggested time:** 15–20 minutes.

2. **Longest Substring Without Repeating Characters**

   - **Prompt:** Given a string `s`, return the length of the longest substring without repeating characters.
   - **Hint:** Variable-size window with a map from char → last index; shrink from the left when you see a repeat.
   - **Example:** `s = "abcabcbb"` → output `3` (substring `"abc"`); `s = "bbbbb"` → output `1` (substring `"b"`).
   - ⏱ **Suggested time:** 25–30 minutes.

3. **Longest Subarray with Sum ≤ K (Non-negative Integers)**

   - **Prompt:** Given an array of non-negative integers `nums` and an integer `k`, find the length of the longest contiguous subarray with sum less than or equal to `k`.
   - **Hint:** Expand `right`, and while `sum > k`, move `left` and subtract. Track the best length.
   - **Example:** `nums = [1, 2, 1, 0, 1, 1, 0]`, `k = 4` → output `5` (subarray `[1, 2, 1, 0, 0]` or any valid of length 5 with sum ≤ 4).
   - ⏱ **Suggested time:** 20–25 minutes.

4. **Longest Substring with At Most K Distinct Characters**

   - **Prompt:** Given a string `s` and an integer `k`, return the length of the longest substring that contains at most `k` distinct characters.
   - **Hint:** Map from char → count; expand right, and while distinct chars > k, shrink left.
   - **Example:** `s = "eceba"`, `k = 2` → output `3` (substring `"ece"`).
   - ⏱ **Suggested time:** 25–30 minutes.

5. **Max Consecutive Ones with at Most K Zero Flips**
   - **Prompt:** Given a binary array `nums` and an integer `k`, return the length of the longest subarray containing only `1`s after flipping at most `k` zeros.
   - **Hint:** Track how many zeros are in the current window; if zeros > k, move `left` until zeros ≤ k again.
   - **Example:** `nums = [1,1,1,0,0,0,1,1,1,1,0]`, `k = 2` → output `6` (flip two zeros inside the window `[0,0,0,1,1,1]` or any optimal window of length 6).
   - ⏱ **Suggested time:** 20–25 minutes.
