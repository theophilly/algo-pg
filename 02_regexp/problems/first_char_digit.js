// Validate that a string should begin with a digit

let string = "0Tring Here";
result = /^\d/.test(string);
console.log("result", result);

result = /^[0-9]/.test(string);
console.log("result", result);
