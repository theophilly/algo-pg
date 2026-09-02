// Validate for all uppercase character's in the string

rightInput = "ADEY";
wrongInput = "w1jjd1";

console.log(/^[A-Z]+$/.test(rightInput));
console.log(/^[A-Z]+$/.test(wrongInput));
