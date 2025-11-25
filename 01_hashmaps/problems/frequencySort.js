// Sorts an array based on frequency (descending) and then value (ascending).

// check bad inputs empty array, or undefined
// loop through once and sort

//My Solution

const frequencySort = (arr) => {
  if (!arr || arr.length < 1) return [];

  const trackedDigit = new Map();

  arr.forEach((element) => {
    trackedDigit.set(element, (trackedDigit.get(element) ?? 0) + 1);
  });

  return Array.from(trackedDigit.entries())
    .sort((a, b) => {
      if (a[1] !== b[1]) {
        return b[1] - a[1];
      }

      return a[0] - b[0];
    })
    .reduce((acc, curr) => {
      return acc.concat(Array(curr[1]).fill(String(curr[0])));
    }, []);
};

let stub1 = [3, 3, 1, 5, 3, 7, 4, 8, 9, 9, 9];
let stub2 = [3, 3, 1, 5, 3, 7, 4, 8, 9, 9, 9, 2, 2, 2, 2, 2, 2, 2];

console.log(frequencySort(stub1));

//REVISED SOLUTION
/**
 * Sorts an array based on frequency (descending) and then value (ascending).
 * @param {number[]} arr - The input array of integers.
 * @returns {string[]} The final array of numbers, repeated and sorted as strings.
 */
function frequencySortRevised(arr) {
  // 1. O(N) Step: Create the Frequency Map
  const frequencyMap = new Map();
  for (const num of arr) {
    // Key: The number itself, Value: The integer count
    frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
  }

  // 2. O(K log K) Step: Convert to Array and Apply Custom Sort
  // a and b are [number, frequency] pairs
  const sortedEntries = Array.from(frequencyMap.entries()).sort((a, b) => {
    const numA = a[0];
    const freqA = a[1];
    const numB = b[0];
    const freqB = b[1];

    // PRIMARY SORT: Frequency (Descending: b - a)
    if (freqA !== freqB) {
      return freqB - freqA; // Higher frequency (b) comes first
    }

    // SECONDARY SORT: Number Value (Ascending: a - b)
    // If frequencies are equal, the smaller number (a) comes first
    return numA - numB;
  });

  // 3. O(N) Step: Reconstruct the Final Array
  const result = sortedEntries.flatMap(([num, count]) => {
    // Creates an array containing 'num' repeated 'count' times as a string
    return Array(count).fill(String(num));
  });

  return result;
}

// Example Usage:
// const arr = [3, 3, 1, 5, 3, 7, 4, 8, 9, 9, 9, 2, 2, 2, 2, 2, 2, 2];
// const sortedArr = frequencySort(arr);

// console.log(sortedArr);
// Expected Output: [ '3', '3', '3', '9', '9', '9', '1', '4', '5', '7', '8' ]

// Key improvements
// 1 Take Advantage of Array Destucturing
