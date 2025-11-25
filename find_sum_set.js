// let's a user know (true/false) whether these two arrays contain any common items
//For Example:
//const array1 = l'a', 'b', 'c' , 'x'];
//const array2 = ['z','y', 'i'];
//should return false.
//---
const array1 = ["z", "k"];
const array2 = ["z", "b", "y", "c", "x"];

//should return true.

function findElement(n, m) {
  a = false;
  n.forEach((el) => {
    if (m.includes(el)) {
      return true;
    }
  });

  return false;
}

// console.log(findElement(array1, array2));

const reverseString = (str) => {
  return str.split("").reverse().join("");
};
// console.log(reverseString("console.log(findElement(array1, array2));"));

mergeSortedArrays = (arr1, arr2) => {
  if (arr1.length < 1 || arr2.length < 2) return [];
  return arr1.concat(arr2).sort((a, b) => a - b);
};

// console.log(mergeSortedArrays([0, 3, 4, 31], [4, 6, 301]));
// [ 0, 3, 4, 4, 6, 30, 31 ]

// Problem: Given the array arr, find and return two indices of the array that add up to weight
// or return -1 if there is no combination that adds up to weight.

// For example, in an array like [1,2,3,4,5], what numbers add up to 9?
// The answers are 4 and 5, of course.

findSum = (arr, weight) => {
  let ind1;
  let ind2;
  const sett = new Set(arr);
  arr.some((value) => {
    const lookUp = weight - value;

    if (sett.has(lookUp)) {
      ind1 = value;
      ind2 = lookUp;
    }
  });

  if (ind1 && ind2) {
    return [ind1, ind2];
  }

  return -1;
};

console.log(findSum([1, 2, 3, 4, 5], 89));
