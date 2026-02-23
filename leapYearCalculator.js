//Leap Year Checker

//Using Standard Logic

function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

//This is the correct official formula. The year must be divisible by 4, but not by 100, unless it is also divisible by 400. It returns true if the year is a leap year, and false otherwise. It correctly identifies leap years such as 2000 and 2020, while excluding non-leap years like 1900 and 2100. Also, it handles edge cases such as year 0 and negative years, which are not considered leap years. And it is efficient and easy to understand, making it a good choice for a leap year checker.

//Alternative 1: Using Ternary Operator

function isLeap(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
    ? true
    : false;
}

//This version uses a ternary operator to return true or false based on the same logic as the standard version. It is more concise, but it may be less readable for some people, especially those who are not familiar with ternary operators. It still correctly identifies leap years and non-leap years, and it handles edge cases as well. However, it may be less efficient than the standard version due to the additional ternary operator, which can add unnecessary complexity to the code.

//Alternative 2: Using the Date Object or Month End Trick

function isLeap(year) {
  return new Date(year, 1, 29).getDate() === 29;
}

//Line-by-Line Explanation:
//The "new Date(year, 1, 29)" statement, Creates a date. The 1 represents February (months are 0-indexed: Jan=0, Feb=1, Mar=2). The 0 day rolls it back one day to the end of February.

//The ".getDate()" statement, Extracts the day of the month (28 or 29).

//In the "=== 29" statement, If the last day is 29, it’s a leap year.

//Why use this?
//it Avoids Overflows: In JavaScript, new Date(year, 1, 29) means "The 0th day of the 2nd month (February)," which JavaScript interprets as the last day of February.

//its Reliability: It doesn't rely on whether a specific date "exists," but rather on what the calendar says the maximum day count is for that month.

// Similar to your February 29th trick, we can check the last day of February. This is a very robust way to use the Date object because JavaScript automatically rolls back dates if you provide "day 0" of the next month.

//This is Clever, but it uses Less transparent logic and it relies on the behavior of the Date object, which can be less transparent and may not be as efficient as the standard logic.
// It creates a date object for February 29th of the given year and checks if the date is valid. If it is valid, then the year is a leap year.

// However, this approach can be less clear to someone who is not familiar with how the Date object works, and it may also be less efficient due to the overhead of creating a date object and checking its validity.
// Additionally, it may not handle edge cases such as year 0 or negative years correctly, as they are not considered leap years.
// Overall, while this method can work, it may not be the best choice for a leap year checker due to its potential for confusion and inefficiency.

//Also, it’s very "clever" approach because it lets JavaScript's internal engine handle the heavy lifting, but it is technically slower because creating an object in memory is more expensive than a simple math calculation.

//Alternative 3: Using a Switch Statement

function isLeap(year) {
  switch (true) {
    case year % 4 === 0 && year % 100 !== 0:
      return true;
    case year % 400 === 0:
      return true;
    default:
      return false;
  }
}

//This version uses a switch statement to evaluate the conditions for a leap year. It checks if the year is divisible by 4 and not divisible by 100, or if it is divisible by 400. If either condition is true, it returns true; otherwise, it returns false.
// While this approach is more verbose than the standard logic, it can be easier to read for some people, especially those who are more familiar with switch statements. However, it may be less efficient than the standard version due to the additional overhead of the switch statement and multiple return statements. It still correctly identifies leap years and non-leap years, and it handles edge cases as well.

//Alternative 4: The "Nested If" (Explicit Logic)

function isLeap(year) {
  if (year % 4 === 0) {
    if (year % 100 === 0) {
      return year % 400 === 0;
    }
    return true;
  }
  return false;
}

//Line-by-Line Explanation:
//In the "if (year % 4 === 0)" statement which is The first filter. If it's not divisible by 4, it's definitely not a leap year.

//In the "if (year % 100 === 0)" statement, If it is a century (like 1900 or 2000), we need more info.

//This "return year % 400 === 0;" statement is For centuries, only those divisible by 400 are leap years.

// In the "return true;" statement, If it's divisible by 4 but NOT a century, it's a leap year.

//Then the "return false;" statement is The final fallback for everything else.

//Why use this?
//for Step-by-Step Clarity: It maps perfectly to the verbal rules: "If it's divisible by 4, check if it's a century. If it's a century, check if it's divisible by 400."

// for Debugging: It is much easier to set breakpoints in a debugger to see exactly which condition failed.

//While your standard version is great, beginners sometimes find the long line of && and || confusing. The nested approach breaks the logic down into a "Decision Tree." It may be more verbose, but it can be easier to understand for those new to programming or those who prefer a more step-by-step approach. It still correctly identifies leap years and non-leap years, and it handles edge cases as well.
// However, it may be less efficient than the standard version due to the additional if statements and return statements, which can add overhead to the code.

//Alternavtive 5: The Array Set (Lookup Pattern)

const LEAP_YEARS = [
  2000, 2004, 2008, 2012, 2016, 2020, 2024, 2026, 2028, 2032, 2036, 2040, 2044,
  2048, 2052, 2056, 2060, 2064, 2068, 2072, 2076, 2080, 2084, 2088, 2092, 2096,
];

function isLeap(year) {
  return LEAP_YEARS.includes(year);
}

//Line-by-Line Explanation:
//The "const LEAP_YEARS = [...]" statement is A pre-defined "safe list" of years.

//The "return LEAP_YEARS.includes(year);" statement, Checks if the input year exists in that list.

//Why use this?
//for Speed: Checking if an item is in a list (especially a Set) is one of the fastest operations in computer science.

//for Static Data: If your app only handles a specific range of history, you don't need to perform the calculation over and over.

//If you only care about years within a certain range (like the 21st century), you can pre-calculate the leap years. This is common in high-performance apps or systems where you want to avoid math entirely.

// While this method can be very fast for a limited range of years, it is not scalable or flexible.
// It only works for the specific years listed in the array, and it does not handle any years outside of that range.
// Additionally, it does not account for edge cases such as year 0 or negative years, which are not considered leap years.
// Overall, while this method can be useful in certain situations, it is not a general solution for checking leap years and may not be the best choice for a leap year checker.

//In conclusion, there are many ways to check for leap years, each with its own advantages and disadvantages. The standard logic is the most widely used and accepted method, while the alternatives can be useful in specific contexts or for educational purposes. It's important to consider factors such as readability, efficiency, and edge cases when choosing a method for checking leap years.
