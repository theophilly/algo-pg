// Validate that a string should is a word that containing only digits

digits = "1234";
wrongInput = "w1jjd1";

console.log(/\b\d+\b/.test(digits));
console.log(/\b\d+\b/.test(wrongInput));

// even though this solution may work it is still wrong
// \b is the main problem, this is because \b doesn't care about anything outside the word it finds.
// it just break the string into words

//CORRECT WAY
// If you want to validate that the entire input is only letters (no spaces, no numbers):

// ^ → start of string
// [A-Za-z]+ → one or more letters
// $ → end of string
// This ensures the entire string is only letters — no spaces, digits, or punctuation.

let res = /^\d+$/.test(digits);
console.log(res);
