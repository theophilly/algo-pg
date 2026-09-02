// Validate for all uppercase words character's in the string

rightInput = "ADEY IS TRYING HIS BES";
wrongInput = "w1jjd1";

console.log(/^[A-Z\s*]+$/.test(rightInput));
console.log(/^[A-Z\s*]+$/.test(wrongInput));
