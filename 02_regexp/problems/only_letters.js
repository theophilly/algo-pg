//  Validate that a word should contain only letters

input = "wjjd";
wrongInput = "wj1jd";

console.log(/\b[A-Za-z]+\b/.test(input));
console.log(/\b[A-Za-z]+\b/.test(wrongInput));
