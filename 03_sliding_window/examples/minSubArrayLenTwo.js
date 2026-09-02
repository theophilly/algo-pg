// Input:  nums   = [2, 3, 1, 2, 4, 3]
//         target = 7

// Goal:   Find smallest window where sum >= 7.
// Answer: 2  (subarray [4, 3])

const minSubArrayLenTwo = (target, nums) => {
  ans = Infinity;

  for (let right = 0; right < nums.length; right++) {
    let sum = nums[right];
    left = right;
    while (sum < target && left < nums.length) {
      sum += nums[left];
      left++;
    }
    if (sum >= target) ans = Math.min(ans, left + 1 - right);
  }
  return ans < Infinity ? ans : -1;
};

console.log(minSubArrayLenTwo(7, [2, 3, 1, 2, 4, 3]));
