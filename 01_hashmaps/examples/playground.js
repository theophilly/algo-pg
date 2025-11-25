const entries = new Map();
entries.set("key", "val");
entries.set("key2", "val");
entries.set("key3", "val");

console.log(Array.from(entries.entries()));

return;
// console.log([...entries.entries()]);

// const newArray = [...entries.entries()];
// const newArray1 = newArray.reduce()

// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("C");
// });

// console.log("D");

const loc_items = [
  "réservé",
  "premier",
  "communiqué",
  "café",
  "adieu",
  "éclair",
];

loc_items.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

// console.log("items", loc_items);

const items = [
  { name: "Edward", value: 21 },
  { name: "Sharpe", value: 37 },
  { name: "And", value: 45 },
  { name: "The", value: -12 },
  { name: "Magnetic", value: 13 },
  { name: "Zeros", value: 37 },
];

// sort by value
items.sort((a, b) => a.value - b.value);

// sort by name
items.sort((a, b) => {
  const nameA = a.name.toUpperCase(); // ignore upper and lowercase
  const nameB = b.name.toUpperCase(); // ignore upper and lowercase
  if (nameA < nameB) {
    return -1;
  }
  if (nameA > nameB) {
    return 1;
  }

  // names must be equal
  return 0;
});

const dates = [
  new Date("2025-11-15"), // November 15
  new Date("2025-11-01"), // November 1
  new Date("2025-11-05"), // November 5
];

dates.sort((a, b) => a.getTime() - b.getTime());

console.log(dates);
