// Problem 1: The Complement Finder (Two Sum II - Return Values)
// This tests your ability to use the Hash Map for O(1) lookups and your understanding of the Complement Pattern.
//     Goal: Given an array of integers nums and a target value k, find if there are two numbers in
//     the array that sum up to k. Return true or false.
//     Example: nums = [10, 4, 7, 9, 2], k = 13. Output: true (because 4+9=13).
//     Optimal Complexity Target: O(N) Time, O(N) Space.

twoSum = (arr, sum) => {
  if (arr.length < 2 || !arr || !sum) return false;
  const seenMap = new Map();
  let val = false;
  arr.forEach((element) => {
    target = sum - element;
    if (seenMap.has(target)) {
      val = true;
    }
    seenMap.set(element, element);
  });

  return val;
};

console.log(twoSum([10, 4, 7, 9, 2], 12));

// Revised solution (same logic, cleaned up)
// Uses complement lookups with a value→index map,
// safer input validation (doesn't reject sum = 0),
// avoids globals, and checks for the complement
// before inserting the current element to prevent
// matching a number with itself.
const twoSumRevised = (nums, k) => {
  if (!Array.isArray(nums) || nums.length < 2 || k == null) {
    return false;
  }

  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const complement = k - current;

    if (seen.has(complement)) {
      return true;
    }

    seen.set(current, i);
  }

  return false;
};

console.log(twoSumRevised([10, 4, 7, 9, 2], 13));
