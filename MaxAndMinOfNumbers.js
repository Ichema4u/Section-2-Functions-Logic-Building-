//Find the maximum and minimum of 5 numbers

//Using Math.max / Math.min

function findMinMax(a, b, c, d, e) {
  return {
    max: Math.max(a, b, c, d, e),
    min: Math.min(a, b, c, d, e),
  };
}

// This is Simple and Built-in efficiency. Good for small number of inputs and for beginners to understand the concept of finding max and min.

//Alternative 1: using Manual Comparison

function findMax(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
//This Shows logic building and understanding of how to find max without built-in functions.
// It is more efficient for larger datasets as it only requires one pass through the array.
// It also helps in understanding the underlying logic of finding maximum values. It is a good exercise for learning and interviews, but for small fixed number of inputs, the built-in functions are more concise and easier to read.
// It is Absolute fastest for massive datasets.

//Alternative 2: Using Spread Operator

function findMinMax(arr) {
  return {
    max: Math.max(...arr),
    min: Math.min(...arr),
  };
}

//This is Clean, Flexible for any length, concise, and leverages modern JavaScript features.
// It is efficient for small to medium-sized arrays and is easy to read.
// However, it may not be the best choice for very large arrays due to potential performance issues with the spread operator.

//Alternative 3: Using a Single for loop with nested if Loops

function findMaxAndMin(numbers) {
  if (numbers.length !== 5) {
    throw new Error("Exactly 5 numbers are required.");
  }

  let max = numbers[0];
  let min = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }

  return { max, min };
}

// This method is efficient as it only requires one pass through the array (O(n) time complexity). It is also straightforward and easy to understand, making it a good choice for learning purposes. However, for small fixed number of inputs, the built-in functions are more concise and easier to read.

//Alternative 4: Using The "Sort and Grab" Method

function findMinMax(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  return {
    min: sorted[0],
    max: sorted[sorted.length - 1],
  };
}

//Line-by-Line Explanation:
//In the "const sorted = [...arr] " statement, We use the spread operator to copy the original array so we don't accidentally mess up the user's data.

//Here ".sort((a, b) => a - b)", By default, .sort() treats numbers like strings ("10" comes before "2"). This compare function ensures a correct numerical sort.

//Here "min: sorted[0] ", The very first item in an ascending list is always the smallest.

//Here "max: sorted[sorted.length - 1]", The last item in the list (index length minus one) is the largest.

//Why use this?
//for Simplicity: It’s conceptually very easy to explain: "Put them in order and look at the ends."

//for Utility: If you also needed to find the median (the middle number), this method would already have the data prepared for you.

//Non-Destructive: Using [...arr] (the spread operator inside brackets) creates a copy, so the original array remains unsorted.

//This approach reorders the array from smallest to largest. Once sorted, the first element is the minimum and the last element is the maximum.

//Drawbacks:
//However, this method is less efficient than the others for finding just the max and min, as sorting typically has a time complexity of O(n log n), while the other methods have a time complexity of O(n). Therefore, it’s not recommended for large datasets if you only need the max and min values.

//Alternative 5: Using the .reduce() Method (Functional Power)

function findMinMax(arr) {
  return arr.reduce(
    (acc, val) => ({
      min: Math.min(acc.min, val),
      max: Math.max(acc.max, val),
    }),
    { min: arr[0], max: arr[0] },
  );
}

//Line-by-Line Explanation:
//The "arr.reduce((acc, val) => { ... }, { initialValue })" statement takes an array and reduces it to a single value (in this case, an object with min and max properties). The acc (accumulator) is our "memory" object, and val is the current number we are looking at.

//Here "{ min: arr[0], max: arr[0] }", This is our seed value. We start by assuming the first number is both the min and the max.

//Here "min: Math.min(acc.min, val)", On every step, we compare our "remembered" min to the current value and keep whichever is smaller.

//Here "max: Math.max(acc.max, val)", Same logic for the maximum.

//Why use this?
//for Elegance: It avoids manual loop counters (i++) and empty variables sitting outside the loop.
//for Modern Standard: Functional programming is highly valued in modern frameworks like React and Vue.

//This is the "pro" way to do a single pass through an array. It "reduces" an entire list of numbers down to a single object containing both results.
// One pass, purely functional style, and very elegant.
// It is a great choice for those who are comfortable with functional programming concepts and want to write clean, modern JavaScript code. However, it may be less intuitive for those not familiar with these concepts, and it may have slightly worse performance than a traditional loop due to the overhead of function calls and object creation.

//Drawbacks:
//It can be less intuitive for those not familiar with functional programming concepts, and it may be overkill for simple tasks where a straightforward loop would suffice.
// Additionally, it may have slightly worse performance than a traditional loop due to the overhead of function calls and object creation.

//Alternative 6: Using The "Destructured Math" One-Liner

const findMinMax = (arr) => ({ min: Math.min(...arr), max: Math.max(...arr) });

//Line-by-Line Explanation:
//Here "const findMinMax = (arr) =>", An arrow function that takes an array.

//Here "({ ... })", The parentheses around the curly braces tell JavaScript we are returning an object literal immediately.

//Here "...arr", The spread operator expands the array into individual arguments (e.g., [1, 2, 3] becomes 1, 2, 3), which is what Math.min/max requires.

//Why use this?
//for Brevity: It's a "one-liner." If you want to write the least amount of code possible, this is it.
//for Readability: For other developers, it's immediately obvious what is happening without reading a block of logic.

//If you are confident that the input will always be an array and you want the shortest possible code, you can use destructuring with Math.min and Math.max. This is a very concise way to achieve the same result, but it relies on the reader's familiarity with both the spread operator and the Math functions.
// It is efficient for small to medium-sized arrays, but for larger arrays, the performance may degrade due to the overhead of spreading the array into individual arguments.
// It is the Shortest and most modern syntax.
