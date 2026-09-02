// Pair Sum in Sorted Array

// Prompt: Given a sorted array of integers nums and a target integer target,
// return true if there exist two numbers that sum to target, otherwise return false.
// Example:
// nums = [1, 2, 4, 6, 8, 9], target = 10 → output true (2 + 8 or 1 + 9).
// nums = [1, 2, 4, 6, 8, 9], target = 3 → output true (1 + 2).
// nums = [1, 2, 4, 6, 8, 9], target = 20 → output false.

function pairSumSorted(arr, k) {
  if (!Array.isArray(arr) || k < 1) {
    return false;
  }

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let lowest = arr[left];
    let highest = arr[right];
    let sum = lowest + highest;

    if (sum == k) {
      return true;
    }

    if (sum > k) {
      right--;
    }

    if (sum < k) {
      left++;
    }
  }
  return false;
}

console.log(pairSumSorted([1, 2, 4, 6, 8, 9], 10));
