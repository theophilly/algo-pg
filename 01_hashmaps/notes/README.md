# 🧠 Hash Maps (Objects/Maps): The O(1) Lookup Powerhouse

## 🎯 I. Hash Map Fundamentals

A **Hash Map** (in JavaScript, typically an **Object** `{}` or a **`Map`** object) is the most critical data structure for optimizing time complexity. Its fundamental benefit is the ability to perform operations in **$O(1)$ (Constant Time)**.

| Operation                             | Time Complexity | Why it's Fast                                            |
| :------------------------------------ | :-------------- | :------------------------------------------------------- |
| **Insertion** (`map.set(key, value)`) | $O(1)$          | Direct memory address calculation using a hash function. |
| **Lookup/Access** (`map.get(key)`)    | $O(1)$          | Direct memory access (no searching required).            |
| **Deletion** (`map.delete(key)`)      | $O(1)$          | Direct memory access.                                    |

### Big O Analysis

- **Time Complexity:** Using a Hash Map often converts an $O(N^2)$ or $O(N \log N)$ solution into an **$O(N)$** solution.
- **Space Complexity:** The major trade-off is the space required to store the map itself, which is typically **$O(N)$** (where $N$ is the number of unique items you store).

---

## 🔎 II. How to Quickly Identify a Hash Map Problem

If a problem contains any of these keywords or constraints, a Hash Map is likely the core tool for the optimal solution:

| Keyword/Constraint                | Why Hash Map Works                                                                                     |
| :-------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **Frequency / Count**             | Maps are the best way to count occurrences of elements in $O(N)$ time.                                 |
| **Uniqueness Check / Duplicates** | Maps/Sets allow $O(1)$ lookups to instantly check if an element has been seen before.                  |
| **$O(N)$ Time is Required**       | If a Brute-Force $O(N^2)$ solution is obvious, the Map is used to eliminate the inner loop.            |
| **"Find a Pair/Complement"**      | The map stores necessary partners for $O(1)$ checking (e.g., `partner = target - current`).            |
| **Grouping/Categorizing**         | Using a canonical "key" (like a sorted string) allows you to group related items together efficiently. |
| **Store "Meta-Data"**             | If you need to track something alongside an element (e.g., its last-seen index, its running sum).      |

---

## 💡 III. The Hash Map Mindset (The "Time for Space" Trade-off)

The most important step is reframing the problem away from slow iteration.

### Example: The Two Sum Problem

**Goal:** Find two numbers in `nums = [4, 1, 9, 2, 7]` that sum to `target = 11`, and return their indices.

### Step 1: Identify the "Slow Step" (Brute-Force Analysis)

The brute-force solution uses a nested loop structure, which is slow.

- **Outer Loop ($O(N)$):** Picks the current number (e.g., **4**).
- **Inner Loop ($O(N)$):** Searches the _rest_ of the array to find the required complement (**7**).
- **Total Time:** $O(N^2)$

> **Mindset Check:** _"My Brute-Force solution is $O(N^2)$. I must use a Hash Map to reduce this to $O(N)$."_

### Step 2: Formulate the $O(1)$ Lookup (Mindset Shift)

The Hash Map's job is to completely replace the Inner Loop's **search** with an **instant check**.

- **Slow Question:** _"Where is the partner in the rest of the array?"_
- **Fast Question:** **"What property or value do I need to store now so that I can instantly check for the partner later?"**

> **Application:** When we are at **4**, we need **7**. Since we haven't seen **7**, we store **4** in the map. Later, when we reach **7**, we calculate the need for **4**. Because **4** is already stored, the pair is instantly found.

### Step 3: Define the Map's Role (Key-Value Setup)

Clearly define what data is required for the check and what is required for the output.

| Role      | Definition                         | Application to Two Sum           |
| :-------- | :--------------------------------- | :------------------------------- |
| **KEY**   | The item you will be looking up.   | The number itself (e.g., **4**). |
| **VALUE** | The "meta-data" you need to store. | **Its Index** (e.g., **0**).     |

| i     | `nums[i]` | Complement Needed ($11 - N$) | Map Check for Complement  | Map State                          |
| :---- | :-------- | :--------------------------- | :------------------------ | :--------------------------------- |
| **0** | **4**     | 7                            | Map **does NOT** have 7.  | Store: `{4: 0}`                    |
| **1** | **1**     | 10                           | Map **does NOT** have 10. | Store: `{4: 0, 1: 1}`              |
| **2** | **9**     | 2                            | Map **does NOT** have 2.  | Store: `{4: 0, 1: 1, 9: 2}`        |
| **3** | **2**     | 9                            | Map **HAS 9!**            | **Match found!** (Indices 2 and 3) |

---

## 💻 IV. The 5 Core Hash Map Patterns (with Examples)

Mastering the Hash Map is about recognizing its primary applications:

### Pattern A: The Complement Finder (Two Sum)

- **Goal:** Find a required "partner" that, when combined with the current element, equals a target.
- **Map Role:** Store elements already processed.

| Element     | Key                | Value          |
| :---------- | :----------------- | :------------- |
| **Element** | The number itself. | **Its Index.** |

**Strategy:** Iterate through the array. For each element `N`, calculate the `complement = target - N`. Check the map for `complement`. If found, you have the pair. If not, add `N` to the map and continue.

### Pattern B: The Frequency Counter (Counting & Uniqueness)

- **Goal:** Count how many times each element appears or check for the first element that appears only once.
- **Map Role:** Store the counts.

| Element     | Key                                             | Value          |
| :---------- | :---------------------------------------------- | :------------- |
| **Element** | The element itself (e.g., character or number). | **Its Count.** |

**Strategy:**

1.  **Pass 1 (Populate):** Loop through the data once, updating the count for each element in the map.
2.  **Pass 2 (Check):** Loop through the data a second time. The first element encountered whose count in the map is `1` is the solution.

### Pattern C: Canonical Key Grouping (Grouping Anagrams)

- **Goal:** Group items that are structurally related but look different (e.g., anagrams, or two identical trees in different parts of a forest).
- **Map Role:** Store the "canonical key" that represents the group.

| Element        | Key                                                           | Value                                                     |
| :------------- | :------------------------------------------------------------ | :-------------------------------------------------------- |
| **Item Group** | A sorted/serialized string representing the item's structure. | **An Array of all original items** that produce this key. |

**Strategy:** Iterate through the input. Generate the unique, canonical key (e.g., sort the letters of a word). Look up the key in the map; if it exists, push the current word to the value-array; if not, create a new entry.

### Pattern D: Bounded Index Tracking (Contains Duplicate II)

- **Goal:** Check if two identical elements are within a maximum distance ($k$) of each other.
- **Map Role:** Store the most recent index.

| Element     | Key                | Value                      |
| :---------- | :----------------- | :------------------------- |
| **Element** | The number itself. | **Its Most Recent Index.** |

**Strategy:** Iterate through the array. When you encounter element `N`:

1.  Check if `N` is in the map.
2.  If yes, check the distance: $| \text{current\_index} - \text{map.get}(N) | \le k$. If true, return `true`.
3.  Always update the map with the **current index** so the stored index is always the most recent one.

### Pattern E: Prefix Sum Mapping (Subarray Sum)

- **Goal:** Efficiently check for subarray sums without looping.
- **Map Role:** Store the frequency of past running totals (prefix sums).

| Element           | Key                                        | Value                                             |
| :---------------- | :----------------------------------------- | :------------------------------------------------ |
| **Running Total** | The value of a running total (Prefix Sum). | **The number of times that Prefix Sum occurred.** |

**Strategy:** Maintain a `currentSum`. For each element, check the map for the `requiredPrefixSum = currentSum - target`. If it exists, you've found a subarray that sums to the target. Update the map by setting `currentSum` and incrementing its frequency.
