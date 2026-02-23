// ─── Pure Functions ─────

// Returns a new array containing only even numbers
const filterEven = (arr) => arr.filter((n) => n % 2 === 0);

// Returns a new array containing the squares of the numbers
const squareAll = (arr) => arr.map((n) => n ** 2);

// Returns a new array containing only objects that have a given property
const filterByProperty = (arr, prop) => arr.filter((obj) => prop in obj);

// Returns the sum of all numbers in an array
const sum = (arr) => arr.reduce((acc, n) => acc + n, 0);

// ─── Higher-Order Function ────────────────────────────────────────────────────

// Applies fn to each element of arr and returns a new array with the results
const applyToEach = (fn, arr) => arr.map(fn);

// ─── Composed Operations ──────────────────────────────────────────────────────

// 1. Sum of the squares of all even numbers in an array
const sumOfSquaresOfEvens = (arr) => sum(squareAll(filterEven(arr)));

// 2. Arithmetic mean of all numbers greater than `threshold`
//    in an array of objects that have a `value` property
const meanGreaterThan = (arr, threshold) => {
  const values = arr
    .filter((obj) => "value" in obj && obj.value > threshold)
    .map((obj) => obj.value);

  if (values.length === 0) return null; // no matching elements
  return sum(values) / values.length;
};

// ─── Demo ───

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("Numbers:", numbers);
console.log("Even numbers:      ", filterEven(numbers));
console.log("Squared numbers:   ", squareAll(numbers));
console.log("Sum:               ", sum(numbers));

console.log("\n--- Higher-order function (square each element) ---");
console.log("applyToEach(n => n**2, numbers):", applyToEach((n) => n ** 2, numbers));

console.log("\n--- Sum of squares of even numbers ---");
console.log("Input:", numbers);
console.log("Result:", sumOfSquaresOfEvens(numbers));
// Even: [2,4,6,8,10] → squares: [4,16,36,64,100] → sum: 220

const objects = [
  { name: "Ivan", value: 3 },
  { name: "Igor",   value: 7 },
  { name: "Hazel", value: 5 },
  { name: "Peter",  value: 12 },
  { name: "Eve"  },           // no `value` property — will be ignored
];

console.log("\n--- filterByProperty (objects with 'value') ---");
console.log(filterByProperty(objects, "value"));

console.log("\n--- Arithmetic mean of values greater than 5 ---");
const threshold = 5;
console.log(`Threshold: ${threshold}`);
console.log("Mean:", meanGreaterThan(objects, threshold));
// values > 5: [7, 12] → mean: 9.5
