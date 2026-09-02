// Counting vowels & consonants in a string

rightInput = "Counting vowels & consonants in a string";
result = rightInput.match(/[^aeiou\W]/gi).length;

console.log(result);
