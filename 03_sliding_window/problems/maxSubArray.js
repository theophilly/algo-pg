// Maximum Sum Subarray of Size K

// Prompt: Given an array of integers nums and an integer k, find the maximum sum of any contiguous subarray of size k.
// Hint: Fixed-size window; maintain a rolling sum as you slide.
// Example: nums = [2, 1, 5, 1, 3, 2], k = 3 → output 9 (subarray [5, 1, 3]).

const maxSubArray = (arr, k) => {
  if (!Array.isArray(arr) || k == null) {
    return -1;
  }

  let sum = 0;
  let left = 0;
  let max = 0;

  for (let right = 0; right <= arr.length; right++) {
    sum += arr[right];

    if (right + 1 >= k) {
      if (sum > max) {
        max = sum;
      }

      sum -= arr[left];
      left++;
    }
  }
  return max;
};

console.log(maxSubArray([2, 1, 5, 1, 3, 2], 3));

// Review notes:
// - Pattern is correct: fixed-size sliding window using sum, left, right.
// - Bug: loop condition should be right < arr.length (not <=),
//   otherwise arr[right] is undefined on the last iteration.
// - Input validation: also guard k > 0 and k <= arr.length;
//   return an error value (e.g., -1) when invalid.
// - If negatives are allowed, initializing max to 0 can be wrong;
//   consider initializing max after the first full window or to -Infinity.
