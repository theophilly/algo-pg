// Problem 3: Canonical Key Grouping (Isomorphic Strings)
// This tests your ability to use two Hash Maps simultaneously to establish a one-to-one mapping or canonical key relationship between elements.
//     Goal: Given two strings, s and t, determine if they are isomorphic.
//     Two strings are isomorphic if the characters in s can be replaced to get t.
//     All occurrences of a character must be replaced with the same character while preserving the order of the characters.
//     No two characters may map to the same character, but a character may map to itself.

//     Example: s = "egg", t = "add". Output: true (e → a, g → d).
//     Example: s = "foo", t = "bar". Output: false (f → b, o → a, but then the second o cannot map to r).
//     Optimal Complexity Target: O(N) Time, O(1) Space (since the total number of characters stored is fixed by the alphabet size).

cannonicalMapping = (s, t) => {
  if (s.length !== t.length) {
    return false;
  }

  val = true;

  const wordMap = new Map();

  for (let i = 0; i < s.length; i++) {
    sChar = s.charAt(i);
    tChar = t.charAt(i);
    if (i > 0) {
      if (!wordMap.get(sChar)) {
        wordMap.set(sChar, tChar);
      } else if (wordMap.get(sChar)) {
        savedTchar = wordMap.get(sChar);
        if (tChar !== savedTchar) {
          val = false;
        }
      }
    } else {
      wordMap.set(sChar, tChar);
    }
  }
  return val;
};

console.log(cannonicalMapping("ab", "cc"));

// Revised solution (full isomorphism check)
// Uses two maps (s→t and t→s) to enforce a
// one-to-one character mapping in both directions,
// safer variable declarations, and early returns
// on mismatches for clearer, O(N) logic.
const canonicalMappingRevised = (s, t) => {
  if (typeof s !== "string" || typeof t !== "string") {
    return false;
  }

  if (s.length !== t.length) {
    return false;
  }

  const sToT = new Map();
  const tToS = new Map();

  for (let i = 0; i < s.length; i++) {
    const sChar = s[i];
    const tChar = t[i];

    if (sToT.has(sChar)) {
      if (sToT.get(sChar) !== tChar) {
        return false;
      }
    } else {
      sToT.set(sChar, tChar);
    }

    if (tToS.has(tChar)) {
      if (tToS.get(tChar) !== sChar) {
        return false;
      }
    } else {
      tToS.set(tChar, sChar);
    }
  }

  return true;
};

console.log(canonicalMappingRevised("egg", "add"));
console.log(canonicalMappingRevised("foo", "bar"));
