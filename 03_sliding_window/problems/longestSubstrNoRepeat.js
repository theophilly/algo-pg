// Longest Substring Without Repeating Characters

// Prompt: Given a string s, return the length of the longest substring without repeating characters.
// Example: s = "abcabcbb" → output 3 (substring "abc"); s = "bbbbb" → output 1 (substring "b").

const longestSubstrNoRepeat = (str) => {
  if (!str) {
    return -1;
  }

  const charSet = new Set();
  let ans = 0;

  for (let right = 0; right < str.length; right++) {
    let currChar = str[right];

    if (charSet.has(currChar)) {
      ans = Math.max(charSet.size, ans);
      charSet.clear();
    } else {
      charSet.add(currChar);
    }
  }

  return Math.max(charSet.size, ans);
};

// console.log(longestSubstrNoRepeat("bbbbb"));

// Sliding window version: uses left/right pointers
// and a Set to maintain the current window of unique chars.
const longestSubstrNoRepeatSliding = (s) => {
  if (typeof s !== "string") {
    return -1;
  }
  if (s.length === 0) {
    return 0;
  }

  const seen = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];

    // what is does here is that it creates a Set of the unique chars
    // but when it reaches a non unique, it deletes it one by one
    // and use left to count how many it deletes
    while (seen.has(ch)) {
      seen.delete(s[left]);
      left++;
    }

    seen.add(ch);
    best = Math.max(best, right - left + 1);
  }

  return best;
};

console.log(longestSubstrNoRepeatSliding("abcdabcbb"));
