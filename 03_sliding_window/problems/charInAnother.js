// Given a string, find the shortest substring
// that contains all characters of another string t.

// s = "ADOBECODEBANC", t = "ABC"
// Output = "BANC"

function charInAnother(s, t) {
  let left = 0;
  let ans = Infinity;

  const lookupChars = new Set(t);

  for (let right = 0; right < s.length; right++) {
    const currentChar = s[right];

    while (lookupChars.has(currentChar)) {
        
    }
  }
}
