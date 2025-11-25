/**
 * Problem: Rotate the contents of an array by `k` steps to the right while keeping the original array untouched.
 * Input: Any array `arr` (numbers, strings, etc.) and an integer `k` that may be larger than `arr.length`.
 * Output: A new array where the last `k` elements wrap around to the front, preserving the relative order.
 * Requirements: Avoid mutating the input; rely on slicing/copying rather than manual swaps.
 * Example: rotate([1, 2, 3, 4], 1) -> [4, 1, 2, 3].
 */
function rotate(arr, k) {
  const count = arr.length === 0 ? 0 : k % arr.length;
  if (count === 0) return [...arr];
  const tail = arr.slice(-count);
  const head = arr.slice(0, arr.length - count);
  return tail.concat(head);
}

// Teaching plan: Picture the array wrapped in a circle, and rotation means pulling the last `k`
// elements to the front. Step 1, protect the original by copying. Step 2, slice out the tail that
// needs to wrap around. Step 3, slice the remaining head. Step 4, concatenate tail + head to form
// the rotated result.

/**
 * Problem: Analyse a block of text and report the `n` most frequent words, with ties broken alphabetically.
 * Input: A string `text` that may contain punctuation/case variance, and an integer `n`.
 * Output: An array of `[word, count]` pairs ordered by descending frequency, then ascending alphabetical order.
 * Requirements: Treat words case-insensitively and ignore punctuation; favour `slice`/`split` style parsing.
 * Example: topNWords("Go go JS", 1) -> [["go", 2]].
 */
function topNWords(text, n) {
  const counts =
    text
      .toLowerCase()
      .match(/\b[a-z]+\b/g)
      ?.reduce(
        (map, word) => map.set(word, (map.get(word) || 0) + 1),
        new Map()
      ) ?? new Map();

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n);
}

// Teaching plan: Every frequency task starts with normalization. Step 1, lowercase the text and
// extract words. Step 2, walk through the words and tally counts in a Map. Step 3, convert the Map
// to an array of [word, count] pairs. Step 4, sort with our rules (highest count first, then
// alphabetical). Step 5, take the first `n` entries for the answer.

/**
 * Problem: Combine time ranges/intervals so that overlapping or touching ranges become a single continuous range.
 * Input: An array of `[start, end]` pairs where `start <= end`; values may be mixed positive/negative.
 * Output: A new array of disjoint `[start, end]` pairs that covers the same number line segments as the input.
 * Requirements: Sort the intervals first, then pass once through to coalesce overlaps.
 * Example: mergeIntervals([[1, 4], [2, 5], [7, 9]]) -> [[1, 5], [7, 9]].
 */
function mergeIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const result = [];

  for (const [start, end] of sorted) {
    if (!result.length || start > result[result.length - 1][1]) {
      result.push([start, end]);
    } else {
      result[result.length - 1][1] = Math.max(
        result[result.length - 1][1],
        end
      );
    }
  }

  return result;
}

// Teaching plan: Visualize the number line. Step 1, copy and sort intervals by starting point so we
// inspect them left to right. Step 2, keep a result stack. Step 3, for each interval, compare it with
// the last one we stored—if they overlap, extend the stored end; if not, push a new entry. Step 4,
// return the merged stack.

/**
 * Problem: Visit every cell of a 2D grid in clockwise spiral order and flatten the numbers you encounter.
 * Input: A rectangular 2D array `matrix`, which may be square or rectangular, but non-empty.
 * Output: A 1D array listing the matrix values starting at the top-left corner and spiralling inward.
 * Requirements: Adjust the traversal bounds after each lap and guard against collapsing rows/columns.
 * Example: spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) -> [1, 2, 3, 6, 9, 8, 7, 4, 5].
 */
function spiralOrder(matrix) {
  if (!matrix.length || !matrix[0].length) return [];

  const res = [];
  let top = 0;
  let bottom = matrix.length - 1;
  let left = 0;
  let right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    for (let col = left; col <= right; col++) res.push(matrix[top][col]);
    top += 1;

    for (let row = top; row <= bottom; row++) res.push(matrix[row][right]);
    right -= 1;

    if (top <= bottom) {
      for (let col = right; col >= left; col--) res.push(matrix[bottom][col]);
      bottom -= 1;
    }

    if (left <= right) {
      for (let row = bottom; row >= top; row--) res.push(matrix[row][left]);
      left += 1;
    }
  }

  return res;
}

// Teaching plan: Imagine peeling layers from an onion. Step 1, track four boundaries (top, bottom,
// left, right). Step 2, traverse the top row, then move the top boundary inward. Step 3, traverse the
// right column, shrink the right boundary. Step 4, if we still have rows/cols left, traverse the
// bottom row backwards and lift the bottom boundary, then traverse the left column upwards and shift
// the left boundary. Step 5, repeat until the boundaries cross.

/**
 * Problem: Order a roster of people primarily by age (youngest first) and secondarily by last name alphabetically.
 * Input: An array of objects shaped like `{ age: number, lastName: string }`.
 * Output: A new array sorted ascending by age, and for equal ages, ascending by last name using locale rules.
 * Requirements: Preserve the original array and build your ordering with a custom comparator.
 * Example: sortPeople([{ age: 30, lastName: "B" }, { age: 30, lastName: "A" }]) -> [{ age: 30, lastName: "A" }, { age: 30, lastName: "B" }].
 */
function sortPeople(people) {
  return [...people].sort((a, b) => {
    if (a.age !== b.age) return a.age - b.age;
    return a.lastName.localeCompare(b.lastName);
  });
}

// Teaching plan: Sorting with tie-breakers mirrors ranking students by grade then name. Step 1, copy
// the array so we do not mutate the input. Step 2, write a comparator that first compares ages. Step
// 3, when ages tie, compare last names using `localeCompare`. Step 4, rely on JavaScript's stable
// sort to deliver a correctly ordered copy.

/**
 * Problem: Break up a list of numbers into equal-sized batches, pad the last batch with zeros, and report each batch sum.
 * Input: An array of numbers `nums` and a positive integer chunk size `k`.
 * Output: An array where each element is the sum of one chunk; the final chunk includes zero padding if `nums.length` is not a multiple of `k`.
 * Requirements: Practice with `splice` by consuming the working copy in-place while keeping the original untouched.
 * Example: chunkSums([1, 2, 3, 4, 5], 2) -> [3, 7, 5].
 */
function chunkSums(nums, k) {
  const arr = [...nums];
  const result = [];

  while (arr.length) {
    const chunk = arr.splice(0, k);
    while (chunk.length < k) chunk.push(0);
    result.push(chunk.reduce((sum, val) => sum + val, 0));
  }

  return result;
}

// Teaching plan: Treat the array like a queue we pop from the front. Step 1, clone the array so we can
// mutate safely. Step 2, while items remain, splice the next `k` values into a chunk. Step 3, pad the
// chunk with zeros to size `k` if needed. Step 4, sum the chunk and push the total to the result. Step
// 5, continue until the queue is empty.

module.exports = {
  rotate,
  topNWords,
  mergeIntervals,
  spiralOrder,
  sortPeople,
  chunkSums,
};
