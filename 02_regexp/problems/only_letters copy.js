//  Validate that a word should contain only letters

input = "wjjd";
wrongInput = "Apple123";

console.log(/^[A-Za-z]+$/.test(input));
console.log(/^[A-Za-z]+$/.test(wrongInput));
