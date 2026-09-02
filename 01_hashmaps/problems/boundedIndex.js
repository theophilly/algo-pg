// Problem 2: Bounded Index Tracking (Contains Duplicate II)
// This tests your ability to use the Hash Map to store index data and perform checks based on distance/constraint.
//     Goal: Given an integer array nums and an integer k,
//     return true if there are two distinct indices i and j in the array such that nums[i] == nums[j]
//     and the absolute difference between i and j is at most k (i.e., ∣i−j∣≤k).
//     Example: nums = [1, 2, 3, 1], k = 3. Output: true (The two 1s are at index 0 and 3, and ∣3−0∣=3≤k).
//     Optimal Complexity Target: O(N) Time, O(N) Space.

boundedIndex = (arr, sum) => {
  if (!arr || arr.length < 1 || !sum) {
    return false;
  }
  const loopMapped = new Map();
  val = false;

  for (let i = 0; i < arr.length; i++) {
    if (i > 0) {
      if (
        loopMapped.has(arr[i]) &&
        Math.abs(loopMapped.get(arr[i]) - i) <= sum
      ) {
        val = true;
      } else {
        loopMapped.set(arr[i], i);
      }
    } else {
      loopMapped.set(arr[i], i);
    }
  }

  return val;
};

console.log(boundedIndex([8, 5, 1, 5], 2));

// Revised solution (same logic, cleaned up)
// Uses a value→lastIndex map, clearer names, proper
// input validation (doesn't reject k = 0), and an
// early return once a valid bounded pair is found.
const boundedIndexRevised = (nums, k) => {
  if (!Array.isArray(nums) || nums.length === 0 || k == null) {
    return false;
  }

  const indexMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i];

    if (indexMap.has(value)) {
      const prevIndex = indexMap.get(value);
      if (Math.abs(i - prevIndex) <= k) {
        return true;
      }
    }

    indexMap.set(value, i);
  }

  return false;
};

console.log(boundedIndexRevised([8, 5, 1, 5], 2));
