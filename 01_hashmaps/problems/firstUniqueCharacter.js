// **First Unique Character in a String**
// - **Prompt:** Given a string `s`, return the index of the first non-repeating character, or `-1` if it doesn’t exist.
// - **Hint:** Use a frequency map, then a second pass.
// - **Example:** `s = "leetcode"` → output `0` (first unique is `'l'`); `s = "aabb"` → output `-1`.
// - ⏱ **Suggested time:** 15–20 minutes.

function firstUniqueCharacter(str) {
  if (str == null || str.length < 2) {
    return false;
  }

  const freqMap = new Map();

  for (let i = 0; i < str.length; i++) {
    currChar = str.charAt(i);
    prevChar = str.charAt(i - 1);
    if (i > 0) {
      if (prevChar !== currChar) {
        if (freqMap.get(prevChar) == 1) {
          return str.indexOf(prevChar);
        }
      }
      freqMap.set(currChar, (freqMap.get(currChar) ?? 0) + 1);
    } else {
      freqMap.set(currChar, 1);
    }
  }
  return -1;
}

console.log(firstUniqueCharacter("lleetcode"));

// Revised solution (two-pass frequency map)
// Builds a full frequency map first, then scans
// for the first index whose character occurs once.
const firstUniqueCharacterRevised = (s) => {
  if (typeof s !== "string" || s.length === 0) {
    return -1;
  }

  const freqMap = new Map();

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    freqMap.set(ch, (freqMap.get(ch) || 0) + 1);
  }

  for (let i = 0; i < s.length; i++) {
    if (freqMap.get(s[i]) === 1) {
      return i;
    }
  }

  return -1;
};

console.log(firstUniqueCharacterRevised("leetcode"));
console.log(firstUniqueCharacterRevised("aabb"));
