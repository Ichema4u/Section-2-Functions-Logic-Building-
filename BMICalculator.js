//BMI Calculator

//Using the Basic Formula

function bmi(weight, height) {
  return weight / (height * height);
}
//This is the Direct calculation. Being a function, we can call it with different values of weight and height to get the BMI for different individuals. Beginner programmers can use this function to understand how BMI is calculated and can also modify it to include additional features such as categorizing the BMI into different ranges (e.g., underweight, normal weight, overweight, etc.) based on the calculated value.

//Alternative 1: Using With Category

function bmi(weight, height) {
  let result = weight / (height * height);
  if (result < 18.5) return "Underweight";
  if (result < 25) return "Normal";
  if (result < 30) return "Overweight";
  return "Obese";
}

//This appears to be more Practical, but it is not accurate or flexible as the first one.
// It categorizes the BMI into different ranges, which can be useful for quickly understanding the health implications of the calculated BMI.
// However, it does not return the actual BMI value, which may be important for some users who want to know their specific BMI number.
// Additionally, it may not account for all possible BMI categories or variations in how BMI is interpreted across different populations.

//Alternative 2: Using the Category Array

function bmiWithCategory(weight, height) {
  const categories = [
    { min: 0, max: 18.5, name: "Underweight" },
    { min: 18.5, max: 25, name: "Normal" },
    { min: 25, max: 30, name: "Overweight" },
    { min: 30, max: Infinity, name: "Obese" },
  ];

  const result = weight / (height * height);
  const category = categories.find((c) => result >= c.min && result < c.max);
  return {
    bmi: result,
    category: category ? category.name : "Unknown",
  };
}

//This is a more comprehensive approach that combines the calculation of BMI with categorization.
// It returns both the BMI value and the corresponding category, providing a more complete picture of an individual's health status.
// The use of an array to define the categories allows for easier maintenance and potential expansion of the categories in the future.
// This approach is more flexible and informative compared to the previous alternatives, making it a better choice for a BMI calculator.
// Also, this is actually a very high-quality pattern used in production because it separates the "Rules" (categories) from the "Logic" (the calculation).

//Alternative 3: Using The "Hybrid Unit" Calculator

function calculateBMI(weight, height, isImperial = false) {
  const multiplier = isImperial ? 703 : 1;
  const bmi = (weight / (height * height)) * multiplier;

  return parseFloat(bmi.toFixed(1));
}

//Line-by-Line Explanation:
//The "isImperial = false" statement uses A Default Parameter. If the user doesn't specify, the function assumes Metric.

//The "const multiplier = isImperial ? 703 : 1;" statement uses A Ternary Operator. Imperial BMI requires multiplying by 703 to convert units correctly.

//This "const bmi = (weight / (height * height)) * multiplier;" statement is The standard math formula.

//The "bmi.toFixed(1)" statement, Converts the number to a string with one decimal place.

//The "parseFloat(...)" statement, Converts that string back into a number so you can still do math with it later.

//Why use this?
//for User Flexibility: You don't need two different functions; one boolean flag handles the entire world.

//for Precision: Using .toFixed(1) and parseFloat ensures you get a clean "24.5" instead of "24.548291..." which is hard for users to read.

//The biggest real-world issue with BMI calculators is that some users use Kilograms/Meters (Metric) and others use Pounds/Inches (Imperial). This function handles both. It also ensures the output is user-friendly and precise, making it suitable for real-world applications.

//Alternative 4: Using The "Descriptive Result" Object (Clean Code)

function getBMISummary(weight, height) {
  const { bmi, category } = bmiWithCategory(weight, height); // Reusing your Alternative 2 logic

  return `Your BMI is ${bmi.toFixed(1)}, which is considered ${category}.`;
}

//Line-by-Line Explanation:
// This "const { bmi, category } = ..." statement  is Object Destructuring. It "plucks" the specific properties out of the object returned by your previous function.

//The `...` statement is A Template Literal. It allows us to inject variables directly into a string using ${}.

//Why use this?
//It is UI Ready: This returns exactly what you would show in a popup or a label on a website.

//DRY (Don't Repeat Yourself): It demonstrates how to "wrap" an existing logic function to extend its functionality.

//Instead of just returning a string or a raw object, we can use Object Destructuring and Template Literals to provide a human-readable summary.
// This is a common pattern in real-world applications where you want to separate the logic of calculating values from the presentation of those values to the user. By reusing the existing logic function (bmiWithCategory), we avoid duplicating code and maintain a clean separation of concerns.

//Alternative 5: Using the "Guard Clause" Validation

function safeBMI(weight, height) {
  if (height <= 0 || weight <= 0) {
    throw new Error("Height and weight must be positive numbers.");
  }

  return weight / Math.pow(height, 2);
}

//Line-by-Line Explanation:
//The "if (height <= 0 || weight <= 0)" statement is A Guard Clause. It checks for impossible values before doing any math.

//The "throw new Error(...)" statement, Stops the program and provides a specific message for the developer/user.

//This "Math.pow(height, 2)" statement Raises the height to the power of 2.

//Why use this?
//for Reliability: It prevents the app from displaying weird results like NaN (Not a Number) or Infinity.

//Math Power: Uses Math.pow(height, 2) instead of height * height, which is more "mathematical" in style.

//A professional-grade function must handle "garbage" data. If a user enters a height of 0, the math will return Infinity or crash. By adding a guard clause at the beginning of the function, we can catch these invalid inputs early and provide a clear error message, improving the robustness and reliability of the application. it's a common best practice in real-world applications to validate inputs before performing calculations to ensure that the function behaves predictably and doesn't produce nonsensical results.

//In summary, the various alternatives provided demonstrate different approaches to implementing a BMI calculator, each with its own advantages and considerations. The choice of which approach to use depends on the specific requirements of the application, the desired level of user feedback, and the need for input validation.
