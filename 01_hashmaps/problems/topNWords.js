// * Problem: Given a text string, return the top n most frequent words sorted by * frequency (descending)
// and lexicographical order (ascending) for ties. * Example: Input topNWords("Go go JS", 1) -> Output [["go", 2]].

// My Solution

// go through each words (array)
// keep track of each word and it frequence (Hash)
// then sort the hash

const topNWords = (str, n) => {
  const brokenWords = str.split(" ");
  const wordTracks = new Map();

  brokenWords.forEach((element) => {
    wordTracks.set(
      element.toLowerCase(),
      (wordTracks.get(element.toLowerCase()) ?? 0) + 1
    );
  });

  return Array.from(wordTracks.entries())
    .sort((a, b) => {
      return b[1] - a[1];
    })
    .sort((a, b) => {
      if (a[1] == b[1]) {
        return a[0].localeCompare(b[0]);
      } else {
        return 0;
      }
    })[0];
};

console.log(topNWords("as hi hi zom Zom Go go JS", 1));

// Revised Solution with Improvements
const topNWordsRevised = (str, n) => {
  if (!str || n === 0) {
    return []; // Handle empty string or n=0 cases
  }

  // 1. Improved word tokenization:
  //    - Match one or more non-alphabetic characters (including spaces, punctuation)
  //    - Filter out any empty strings that might result from splitting
  const brokenWords = str
    .toLowerCase() // Convert entire string to lowercase once
    .split(/[^a-z]+/) // Split by one or more non-alphabetic characters
    .filter((word) => word.length > 0); // Remove empty strings

  const wordTracks = new Map();

  brokenWords.forEach((word) => {
    wordTracks.set(word, (wordTracks.get(word) ?? 0) + 1);
  });

  // 2. Single, combined sort for frequency and lexicographical order
  const sortedWords = Array.from(wordTracks.entries()).sort((a, b) => {
    const wordA = a[0]; // The word string
    const countA = a[1]; // The word count
    const wordB = b[0];
    const countB = b[1];

    // Primary sort: by frequency (descending)
    if (countA !== countB) {
      return countB - countA; // Higher frequency first
    }

    // Secondary sort: if frequencies are equal, sort by word (lexicographical ascending)
    return wordA.localeCompare(wordB); // 'a' before 'b'
  });

  // 3. Return the top N words using slice
  return sortedWords.slice(0, n);
};

console.log(topNWords("as hi hi zom Zom Go go JS", 1)); // Output: [["go",2]] (after fixing logic for n=1)
console.log(topNWords("Go go JS JavaScript java java", 2));
// Expected: [["java", 2], ["go", 2]] (assuming "go" is lexicographically before "java")
// Your current logic would output: [["go",2]]
// With fix: [["go", 2], ["java", 2]]
console.log(topNWords("apple banana apple orange banana apple", 2));
// Expected: [["apple", 3], ["banana", 2]]
console.log(topNWords("Hello, world! Hello there, world.", 3));
// Expected: [["hello", 2], ["world", 2], ["there", 1]] (or other order for ties if multiple words have 1 count)
console.log(topNWords("A B A c B C", 3));
// Expected: [["a", 2], ["b", 2], ["c", 2]]

// Key improvements
// 1 Always Handle Edge cases
// 2 prefer Regex for word breaks instead
// 3 sorting can be done at one go intead of two sorts
// 4 Always check returns
