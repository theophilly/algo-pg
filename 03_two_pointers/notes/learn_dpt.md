👈👉 **Two Pointers Pattern**

The **Two Pointers** pattern uses two indices (pointers) to iterate through an array or string simultaneously.  
It’s highly effective for problems that involve:

- Checking **pairs** that satisfy a condition (e.g., sum to a target)
- **Reversing** or comparing elements from both ends
- **Partitioning** or compressing arrays in place

At a high level, there are two main styles:

- **Opposite Ends** – Pointers start at the beginning (`left`) and the end (`right`) and move toward the middle.  
  Best for **sorted arrays** and pair problems.
- **Same Direction (Slow & Fast)** – Both pointers start from the beginning and move in the **same direction** at different speeds.  
  Useful for **removing duplicates**, **cycle detection**, and many **linked list** problems.

Below are both styles with examples, traces, and key takeaways.

---

## 🔹 Two Pointers (Opposite Ends)

### 📌 When do we use it?

Mainly when:
✔ The array/string is **sorted**
✔ We need to find **pairs**, **reverse**, or **compare** elements

### 🧠 Core Idea

Start with:

- `left` pointer at the **start**
- `right` pointer at the **end**

Move them **towards each other** based on some condition.

---

## 📍Example Problem

> **Find two numbers in a sorted array that sum to a target**
> Return their indices.

### Input

```
nums = [2, 3, 4, 7, 11, 15]
target = 9
```

### Goal

2 + 7 = 9 → indices (0,3)

---

## 🧩 Code (Opposite Ends)

```python
def two_sum_sorted(nums, target):
    left = 0
    right = len(nums) - 1

    while left < right:
        current_sum = nums[left] + nums[right]

        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1
        else:
            right -= 1

    return []
```

---

## 🔍 Iteration Trace Table

| Step | left idx | right idx | nums[left] | nums[right] | current_sum | Action                        |
| ---- | -------: | --------: | ---------: | ----------: | ----------: | ----------------------------- |
| 1    |        0 |         5 |          2 |          15 |          17 | sum > target → move `right--` |
| 2    |        0 |         4 |          2 |          11 |          13 | sum > target → move `right--` |
| 3    |        0 |         3 |          2 |           7 |           9 | sum == target → 🎯 found!     |

Result returned: **(0, 3)**

---

## 💡 Why this works

- Since array is **sorted**, if the sum is too large → move right pointer left
- If the sum is too small → move left pointer right
- This eliminates large chunks of the search → **O(n)** instead of **O(n²)**

---

### 🔥 Summary

| Feature                | Benefit                                   |
| ---------------------- | ----------------------------------------- |
| Opposite ends pointers | Efficient movement towards optimal answer |
| Sorted data            | Allows decisions about pointer movements  |
| Time complexity        | **O(n)**                                  |

Absolutely — now we move to the **second major style** of Two Pointers 👇

---

# 🔹 Two Pointers — Same Direction (Slow & Fast)

### 🧠 Core Idea

Both pointers **start at the beginning**, but:

- **Fast pointer** moves **quicker** (or checks ahead)
- **Slow pointer** lags behind to **build** or **validate** results

This pattern is useful for:
✔ Removing duplicates
✔ Detecting cycles
✔ Partitioning arrays
✔ Linked list problems

---

## 📌 Example Problem

> **Remove duplicates from a sorted array**
> Return the new length and modify array in-place to contain only unique values.

### Input

```
arr = [1, 1, 2, 2, 2, 3]
```

Goal → `[1, 2, 3]`

---

## 🧩 Code

```python
def remove_duplicates(arr):
    if not arr:
        return 0

    slow = 0  # unique index
    for fast in range(1, len(arr)):
        if arr[fast] != arr[slow]:
            slow += 1
            arr[slow] = arr[fast]

    return slow + 1   # number of unique elements
```

---

## 🔍 Trace Table

Initial:

```
arr = [1, 1, 2, 2, 2, 3]
slow = 0
fast starts at 1
```

| Step | fast idx | slow idx | arr[fast] | arr[slow] | Equal? | Action                   | Array State        |
| ---- | -------: | -------: | --------: | --------: | :----: | ------------------------ | ------------------ |
| 1    |        1 |        0 |         1 |         1 |   ✔    | do nothing               | [1, 1, 2, 2, 2, 3] |
| 2    |        2 |        0 |         2 |         1 |   ✘    | slow=1, replace arr[1]=2 | [1, 2, 2, 2, 2, 3] |
| 3    |        3 |        1 |         2 |         2 |   ✔    | do nothing               | [1, 2, 2, 2, 2, 3] |
| 4    |        4 |        1 |         2 |         2 |   ✔    | do nothing               | [1, 2, 2, 2, 2, 3] |
| 5    |        5 |        1 |         3 |         2 |   ✘    | slow=2, replace arr[2]=3 | [1, 2, 3, 2, 2, 3] |

---

### 🏁 End Result

- `slow = 2` → **unique count = slow + 1 = 3**
- Modified array (first part):
  `[1, 2, 3]`

✔ All unique values collected to the **left side** of the array
✔ No extra memory used → O(1) space

---

## 📌 Why Does This Work?

The **fast pointer** scans the array
The **slow pointer** keeps the **position of the last unique element**

Each time we discover a **new value**, we:

- Move `slow` forward
- Copy the new value there

This makes the operation **linear**:
⏱️ Time Complexity: **O(n)**
💾 Space Complexity: **O(1)**

---

## 🔥 Summary Table

| Pointer | Purpose                             |
| ------- | ----------------------------------- |
| Slow    | Holds place for next unique element |
| Fast    | Scans ahead for new elements        |

---

## 📝 Important Notes & Patterns to Remember

- **Know when to sort first**  
  Many opposite-ends two-pointer problems assume a **sorted** array (e.g., pair sum).  
  If input is unsorted, you often sort first (O(n log n)), then apply the O(n) two-pointer scan.

- **Two pointers ≠ always arrays**  
  The same ideas apply to **strings** (palindrome checks) and **linked lists** (fast/slow cycle detection).

- **Space vs. time trade-off**  
  Two-pointers solutions are often **O(1) extra space** alternatives to hash-based or brute-force methods.

- **Common “two-pointer thinking” questions**  
  - Can I avoid a nested loop by having **two indices** moving intelligently?  
  - Is there a **sorted** structure I can exploit?  
  - Can one pointer **scan**, while the other **builds/compresses** results in place?

When practicing, always ask:  
> “Can I solve this with two pointers instead of a double loop?”  
If yes, you’re likely heading toward a more optimal solution.

---

## 🧪 Two Pointers Practice Questions

Use these to drill both “opposite ends” and “same direction” patterns. Try to solve each from scratch within the suggested time, then refactor.

1. **Pair Sum in Sorted Array (Opposite Ends)**  
   - **Prompt:** Given a sorted array of integers `nums` and a target integer `target`, return `true` if there exist two numbers that sum to `target`, otherwise return `false`.  
   - **Example:**  
     - `nums = [1, 2, 4, 6, 8, 9]`, `target = 10` → output `true` (`2 + 8` or `1 + 9`).  
     - `nums = [1, 2, 4, 6, 8, 9]`, `target = 3` → output `true` (`1 + 2`).  
     - `nums = [1, 2, 4, 6, 8, 9]`, `target = 20` → output `false`.  
   - ⏱ **Suggested time:** 15–20 minutes.

2. **Container With Most Water (Opposite Ends)**  
   - **Prompt:** Given an array `height` where each element represents a vertical line at that index, find the maximum area of water a container can store using two lines.  
   - **Example:**  
     - `height = [1,8,6,2,5,4,8,3,7]` → output `49` (between heights `8` and `7`).  
   - ⏱ **Suggested time:** 25–30 minutes.

3. **Valid Palindrome (Opposite Ends on String)**  
   - **Prompt:** Given a string `s`, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.  
   - **Example:**  
     - `s = "A man, a plan, a canal: Panama"` → output `true`.  
     - `s = "race a car"` → output `false`.  
   - ⏱ **Suggested time:** 15–20 minutes.

4. **Remove Duplicates from Sorted Array (Same Direction)**  
   - **Prompt:** Given a sorted integer array `nums`, remove the duplicates in-place such that each unique element appears only once. Return the new length.  
   - **Example:**  
     - `nums = [1,1,2,2,2,3]` → output length `3`, array becomes `[1,2,3,...]`.  
   - ⏱ **Suggested time:** 20–25 minutes.

5. **Move Zeros (Same Direction / Partitioning)**  
   - **Prompt:** Given an array `nums`, move all `0`s to the end while maintaining the relative order of the non-zero elements. Do this in-place with O(1) extra space.  
   - **Example:**  
     - `nums = [0,1,0,3,12]` → output array `[1,3,12,0,0]`.  
   - ⏱ **Suggested time:** 20–25 minutes.

6. **Middle of Linked List (Fast & Slow Pointers)**  
   - **Prompt:** Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.  
   - **Example:**  
     - List: `1 → 2 → 3 → 4 → 5` → output node with value `3`.  
     - List: `1 → 2 → 3 → 4 → 5 → 6` → output node with value `4`.  
   - ⏱ **Suggested time:** 15–20 minutes.
