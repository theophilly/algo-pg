// Input:  nums   = [2, 3, 1, 2, 4, 3]
//         target = 7

// Goal:   Find smallest window where sum >= 7.
// Answer: 2  (subarray [4, 3])

const minSubArrayLen = (target, nums) => {
  let ans = Infinity;
  let Left = 0;
  let sum = 0;

  for (let Right = 0; Right < nums.length; Right++) {
    sum += nums[Right];

    while (sum >= target) {
      ans = Math.min(ans, Right + 1 - Left);
      sum -= nums[Left];
      Left++;
    }
  }
  return ans;
};

console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]));

// You nailed the core pattern. A few small points:

// Logic / pattern:
// Correct sliding window: expand Right, accumulate sum, and shrink Left while sum >= target, updating the minimum length each time.
// This matches the notes and the trace exactly.

// Minor issues / improvements:
// sum = sum += nums[Right]; is redundant and a bit confusing; sum += nums[Right]; is enough.
// Per the usual LeetCode-style spec, if no valid subarray exists you should return 0 instead of Infinity.
// So after the loop: return ans === Infinity ? 0 : ans;.

// Variable naming: left/right (lowercase) is more conventional in JS than Left/Right, but that’s stylistic.
// Correctness check:
// For your test target = 7, nums = [2,3,1,2,4,3], your function returns 2, which matches the expected answer ([4,3]).
