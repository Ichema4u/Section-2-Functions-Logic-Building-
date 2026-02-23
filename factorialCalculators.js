//Factorial Calculator

//Using a For Loop (Iterative)

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// This is Safe and has No stack overflow. It is also faster than the recursive version for large values of n. it is also more memory efficient as it does not require the overhead of multiple function calls. However, it may be less elegant and harder to read than the recursive version for some programmers.

//Alternative 1: Using Recursion

function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

//Shows deeper understanding. This is elegant and easy to understand, but it can lead to stack overflow for large values of n due to too many recursive calls. It also has more overhead due to multiple function calls, which can make it slower than the iterative version for large values of n. i.e.,Risk for large numbers. It is also more memory intensive as it requires additional memory for each function call on the call stack.

//Alternative 2:Using the Array + Reduce

function factorial(n) {
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (acc, val) => acc * val,
    1,
  );
}

//This is a more functional programming approach.
// It is elegant and easy to read, but it can be less efficient than the iterative version for large values of n due to the overhead of creating an array and using reduce.
// It also has a risk of stack overflow for large values of n due to the use of reduce, which can lead to too many function calls.
// Additionally, it may be less efficient in terms of memory usage compared to the iterative version, as it creates an array that holds all the numbers from 1 to n before reducing them.
// Functional style and use of higher-order functions. It is also more concise and can be easier to read for those familiar with functional programming concepts.
// However, it may not be as performant as the iterative version for large values of n due to the overhead of creating an array and using reduce.
//This is Modern JavaScript.

//Alternative 3: Using The BigInt Factorial (Solving the "Accuracy" Problem)

function factorialBigInt(n) {
  let result = BigInt(1);
  for (let i = 1; i <= n; i++) {
    result *= BigInt(i);
  }
  return result;
}

console.log(factorialBigInt(30)); // Output: 265252859812191058636308480000000n

//Line-by-Line Explanation:
//In the "let result = BigInt(1);" statement,  We initialize the result as a BigInt. You can't mix regular numbers and BigInts, so we must start here.

//Then the "for (let i = 1; i <= n; i++)" statement is a standard loop, just like your first example.

//Next is the "result *= BigInt(i);" Statement, We convert the counter i into a BigInt before multiplying it into our total.

//The "return result;" statement Returns the final value ending in n (the BigInt suffix).

//Why use this?
//for Precision: Regular numbers in JS will return scientific notation (like 2.43e+18) for large factorials. BigInt provides the exact digits.

//for Reliability: Essential for any mathematical or financial application where "close enough" isn't good enough.

//In JavaScript, the maximum safe integer is 2 raised to the power of 53 minus 1. If you calculate factorial(20) with a regular number, the result becomes inaccurate. BigInt allows you to calculate factorials of massive numbers without losing precision. No more "scientific notation" errors with BigInt Factorial.

//Drawback: BigInt is not supported in all environments, and it can be less efficient than regular numbers for small values of n due to the overhead of using BigInt.
// Additionally, it may not be necessary for most applications that do not require extremely large factorials, so it should be used judiciously based on the specific needs of your application.
// BigInt factorial can cause a "Stack Overflow" because the computer has to remember every previous step. Tail Call Optimization re-writes the recursion so the computer only needs to remember the current step. This allows you to calculate factorials of much larger numbers without running into memory issues.
// However, it's important to note that TCO is not universally supported in all JavaScript engines, so it may not work in every environment.

//Alternative 4: Using Tail Call Optimization (The "Safe" Recursion)

function factorial(n, accumulator = 1) {
  if (n === 0) return accumulator;
  return factorial(n - 1, n * accumulator);
}

//Line-by-Line Explanation:
//In the "accumulator = 1" statement, We pass the "running total" into the next function call as an argument.

//In the "if (n === 0) return accumulator;" statement, which is The base case. When we hit zero, we just return the total we've been carrying along.

//Next is the "return factorial(n - 1, n * accumulator);" statement. This is the "Tail Call." Because the function returns only the next function call (with no extra math outside it), the computer can clear the previous function from memory immediately.

//Why use this?
//for Memory Efficiency: It combines the "elegance" of recursion with the "performance" of a loop.

//following Modern Standards: While not all browsers support Tail Call Optimization (TCO) perfectly, it is the mathematically "correct" way to write recursion in functional programming.

//Standard recursion in the BigInt Factorial can cause a "Stack Overflow" because the computer has to remember every previous step. TCO re-writes the recursion so the computer only needs to remember the current step. This allows you to calculate factorials of much larger numbers without running into memory issues.
// So, it is a powerful technique for optimizing recursive functions, especially when dealing with large inputs that would otherwise lead to stack overflow errors. By using TCO, you can write recursive functions that are both elegant and efficient, without worrying about hitting the call stack limit.

// However, it's important to note that TCO is not universally supported in all JavaScript engines, so it may not work in every environment.

//Alternative 5: Using Memoization (The "Fast" Recursion or The "Speed" Solution)

const cache = {};

function memoFactorial(n) {
  if (n in cache) return cache[n]; // Return stored result if it exists
  if (n === 0) return 1;

  cache[n] = n * memoFactorial(n - 1); // Store result before returning
  return cache[n];
}

//Line-by-Line Explanation:
//In the "const cache = {};" statement, An object sitting outside the function is created to act as our "memory."

//In the "if (n in cache) " statement, We check if we have already calculated this specific number before.

//In the "cache[n] = ..." statement, If it's a new number, we do the math and save the result in our object "cache" before handing it back to the user.

//Why use this?
//Blazing Speed: The second time you ask for memoFactorial(10), the answer is instant (0ms).

//for Optimization: This is a key concept in heavy computing and React development (e.g., useMemo).

//If you are building a dashboard that calculates factorials frequently, you don't want to re-calculate factorial(10) every time. Memoization stores the results of previous calculations in a "cache." When you call the function again with the same input, it can return the result from the cache instantly, without having to do all the calculations again. This can significantly improve performance for functions that are called repeatedly with the same arguments. So, it Never calculates the same number twice, which can lead to a dramatic increase in speed for large values of n.

//However, it does use more memory to store the results, and it may not be necessary for small values of n where the performance difference is negligible.
