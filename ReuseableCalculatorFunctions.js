//Reuseable calculator Functions

//using Separate Functions (Clean & Modular)
function add(num1, num2) {
  return num1 + num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return num1 / num2;
}

//The devide function includes error handling to prevent division by zero, which is a common edge case in calculator applications. it can also be used in a larger calculator application where users can input numbers and select operations, making the code more organized and maintainable. it can be easily extended to include more complex operations like exponentiation, modulus, or even trigonometric functions as needed.
//it can be rewritten as

function divide(num1, num2) {
  return num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
}

//This version of the divide function uses a ternary operator to check if num2 is zero. If it is, it returns a string message instead of throwing an error. This approach can be more user-friendly in certain contexts, such as a simple calculator application where you want to display an error message rather than halting execution with an exception.
// All of the above are Very readable, Easy to test individually and Best beginner structure. They are also maintainable functions that can be reused in various parts of a larger application, making them a great choice for building a calculator or any other application that requires basic arithmetic operations.

//Alternative 1: Using Single Function with Operator

function calculate(a, b, operator) {
  if (operator === "+") return a + b;
  if (operator === "-") return a - b;
  if (operator === "*") return a * b;
  if (operator === "/") return b !== 0 ? a / b : "Cannot divide by 0";
}

//This function takes two numbers and an operator as arguments and performs the corresponding arithmetic operation based on the operator provided.
// It uses a series of if statements to determine which operation to perform, and includes error handling for division by zero.
// This approach can be more concise and easier to manage when dealing with multiple operations, as it centralizes the logic in a single function.
// However, it may be less modular than having separate functions for each operation, as all operations are handled within one function rather than being separated into individual functions.
//The codes above are Compact, have Easier UI integration. However, they are Harder to scale.
// If you want to add more operations, you would need to modify the existing function, which can lead to a more complex and less maintainable codebase.
// Additionally, it may be less intuitive for beginners who are learning about functions and modular programming, as it combines multiple operations into a single function rather than separating them into distinct functions.

//Alternative 2: Using Object Method Map

const calculator = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => (b !== 0 ? a / b : "Cannot divide by 0"),
};

function calculate(a, b, operator) {
  return calculator[operator](a, b);
}

//In this approach, we define an object called calculator that maps each operator to a corresponding function that performs the desired operation. The calculate function then takes two numbers and an operator as arguments and uses the operator to look up the appropriate function in the calculator object, which is then called with the provided numbers.
// This method allows for a more scalable and maintainable codebase, as adding new operations simply involves adding new key-value pairs to the calculator object without needing to modify the existing calculate function.
// It also keeps the logic organized and makes it easier to manage multiple operations in a clean and efficient way.
// It has the advantages of being Compact, Easier UI integration, and Scalable.
// However, it may be less intuitive for beginners who are learning about functions and modular programming, as it relies on more advanced concepts like objects and higher-order functions, which may require a deeper understanding of JavaScript to fully grasp.
// it has Clean architecture and it is Closest to real engineering pattern.

//Alternative 3: Using the "Class-Based" State Machine

class Calculator {
  constructor() {
    this.result = 0;
  }

  add(val) {
    this.result += val;
    return this;
  }
  subtract(val) {
    this.result -= val;
    return this;
  }
  multiply(val) {
    this.result *= val;
    return this;
  }

  equals() {
    return this.result;
  }
}

// Usage:
const myCalc = new Calculator();
const total = myCalc.add(10).multiply(2).subtract(5).equals(); // 15

//Line-by-Line Explanation:
//The "class Calculator {" statement Defines a blueprint for a calculator object.

//The "constructor() { this.result = 0; }" statement is A special function that runs once when you create a new calculator. It sets the starting value to 0.

//The "add(val) { this.result += val; return this; }" statement Adds a number to the current result. The "return this" allows you to immediately call another function on the same object.

//The "equals() { return this.result; }" statement Simply returns the final value when the user is done chaining.

//Why use this?
//Method Chaining: By returning this, you can chain operations like a sentence (add(10).multiply(2)).

//State Management: It "remembers" the current value, which is exactly how a physical handheld calculator works.

//In a real calculator app, you aren't just performing one-off math; you are keeping track of a "running total." Using a Class allows you to maintain that state.

//This approach is more complex and may be less intuitive for beginners, as it involves concepts like classes, method chaining, and state management.
// However, it closely mimics the behavior of a real calculator and can be a powerful way to manage complex calculations while keeping the code organized and maintainable.
// It also allows for easy extension in the future, such as adding more operations or features without significantly altering the existing structure.

//Alternative 4: Using the Command Pattern (History & Undo)

function createCalculator() {
  let value = 0;
  const history = [];

  return {
    execute(fn, num) {
      value = fn(value, num);
      history.push({ fn, num });
    },
    undo() {
      const last = history.pop();
      // Logic to reverse the specific operation would go here
    },
    currentValue: () => value,
  };
}

//Line-by-Line Explanation:
//The "let value = 0;" statement, is A "private" variable that can only be accessed by the functions inside createCalculator.

//The "const history = [];" statement is An empty list to store every operation performed.

// The "execute(fn, num)" statement is A high-order function that takes a math function (like add) and a number, then applies it.

// The "history.push(...) " statement Saves the action so it can be reviewed or reversed later.

//Why use this?
//Traceability: You have a full log of every calculation the user made.

//Complex UI: This is how "History" sidebars in calculator apps are built.

//A major feature of professional apps is the ability to "Undo." By treating every operation as a "Command," we can store them in an array. When the user wants to undo, we can simply pop the last command and reverse it. This pattern is powerful for building complex applications that require a history of actions and the ability to revert changes, such as in text editors, drawing applications, or advanced calculators with a history feature.

//Alternative 5: Using the Proxy Pattern (Calculation Logging)

const mathOps = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => (b !== 0 ? a / b : "Cannot divide by 0"),
};

const loggedCalc = new Proxy(mathOps, {
  get(target, prop) {
    console.log(`Performing operation: ${prop}`); // Logs the operation being accessed
    return target[prop];
  },
});

// Usage: loggedCalc.add(5, 10); -> Logs "Performing operation: add"

//Line-by-Line Explanation:
//The "const loggedCalc = new Proxy(mathOps, {" statement Wraps our existing math object in a Proxy "shield."

// The "get(target, prop) {" statement is a "trap" that catches whenever someone tries to access a property (like .add).

//The "console.log(...)" statement Executes the log before actually providing the function.

//The "return target[prop]" statement Finally gives the user the actual math function they asked for.

//Why use this?
//for Debugging: It’s great for seeing exactly what is happening in a complex app without adding console.log to every single function.

//for Meta-programming: It allows you to add behavior (like logging) to a calculator without changing the math logic at all.

//JavaScript Proxies allow you to "intercept" calls to an object. We can use this to automatically log every calculation to the console as it happens.

//This approach is more advanced and may be less intuitive for beginners, as it involves concepts like proxies and meta-programming.
// However, it can be a powerful way to add additional functionality (like logging) to your calculator without modifying the existing codebase.
// It allows for separation of concerns, where the math logic remains clean and focused on calculations, while the logging logic is handled separately through the proxy.
// This can be especially useful in larger applications where you want to keep your code organized and maintainable while still providing useful features like logging or debugging.
// It Adds logging or security without touching math code.
// It also allows for easy extension in the future, such as adding more operations or features without significantly altering the existing structure.
