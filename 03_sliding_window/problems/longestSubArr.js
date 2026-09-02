// Longest Subarray with Sum ≤ K (Non-negative Integers)

// Prompt: Given an array of non-negative integers nums and an integer k,
// find the length of the longest contiguous subarray with sum less than or equal to k.
// Example: nums = [1, 2, 1, 0, 0, 1, 0], k = 4 → output 5 (subarray [1, 2, 1, 0, 0] or any valid of length 5 with sum ≤ 4).

function longestSubArr(nums, k) {
  let ans = -Infinity;
  let sum = 0;
  let left = 0;

  for (right = 0; right < nums.length; right++) {
    sum += nums[right];

    while (sum > k) {
      sum -= nums[left];
      left++;
    }
    ans = Math.max(ans, right + 1 - left);
  }
  return ans;
}

console.log(longestSubArr([3, 0, 0, 0, 1, 4], 4));
