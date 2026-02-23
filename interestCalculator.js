//Interest Calculator

//Using Simple Interest

function simpleInterest(p, r, t) {
  return (p * r * t) / 100;
}
//This is the Basic formula. Itakes three parameters: principal (p), rate of interest (r), and time (t). It calculates the simple interest by multiplying the principal, rate, and time, and then dividing by 100 to get the percentage. The function returns the calculated simple interest. To use this function, you can call it with specific values for principal, rate, and time.
//This is a simple implementation of an interest calculator using the simple interest formula. You can further enhance this function by adding error handling, allowing for different compounding periods, or even creating a user interface for easier input. Beginner friendly and straightforward, this function serves as a basic building block for understanding how interest calculations work in programming.

//Alternative 1: Using Compound Interest

function compoundInterest(p, r, t) {
  return p * Math.pow(1 + r / 100, t);
}

//This is the Real-world finance logic. It calculates the compound interest based on the principal (p), rate of interest (r), and time (t). The formula used is: A = P(1 + r/n)^(nt), where A is the amount after interest, P is the principal, r is the annual interest rate, n is the number of times interest is compounded per year, and t is the time in years. In this function, we assume that interest is compounded annually (n = 1). The function returns the total amount after applying compound interest. You can call this function with specific values for principal, rate, and time to get the final amount after interest.

//Alternative 2: Using Config Object

const interestCalculator = {
  simple: (p, r, t) => (p * r * t) / 100,
  compound: (p, r, t) => p * Math.pow(1 + r / 100, t),
};

//This is a more organized and scalable approach. We define an object called interestCalculator that contains two methods: simple and compound. Each method implements the respective interest calculation logic. This structure allows for easy extension in the future if you want to add more types of interest calculations (e.g., continuous compounding, amortization, etc.). You can call these methods using interestCalculator.simple(p, r, t) or interestCalculator.compound(p, r, t) to get the desired results. This design promotes code reusability and maintainability while keeping the logic organized within a single object.

//Alternative 3: Using the "Frequency-Aware" Compounder

function calculateTotal(p, r, t, n = 12) {
  const ratePerPeriod = r / 100 / n;
  const totalPeriods = n * t;
  return p * Math.pow(1 + ratePerPeriod, totalPeriods);
}

//Line-by-Line Explanation:
//The "function calculateTotal(p, r, t, n = 12)" statement, Accepts Principal, Rate, Time (years), and Frequency (n), defaulting to monthly (12).

//The "const ratePerPeriod = r / 100 / n;" statement, Converts the annual percentage rate into a decimal and divides it by the number of times it hits per year.

//The "const totalPeriods = n * t;" statement, Calculates how many times the interest will actually be applied over the total number of years.

//The "return p * Math.pow(...)" statement, Applies the standard compound interest formula: A=P(1+ (r/n))power(nt), where A is the total amount after interest, P is the principal, r is the annual interest rate, n is the number of compounding periods per year, and t is the time in years. This returns the final amount after applying compound interest with the specified frequency.

//Why use this?
//for Accuracy: It matches how actual banks work.

//for Flexibility: By changing n, you can calculate monthly (12), quarterly (4), or daily (365) growth.

//In the real world, interest is rarely compounded only once a year. Credit cards compound daily, and savings accounts often compound monthly. This function adds a frequency parameter. By default, it assumes monthly compounding (n = 12), but you can easily change it to quarterly (n = 4) or daily (n = 365) by passing a different value for n when calling the function. This makes the function more versatile and better suited for real-world financial calculations.

//Alternative 4: Using The Iterative "Yearly Breakdown" (Schedule)

function getGrowthSchedule(p, r, t) {
  const schedule = [];
  let balance = p;

  for (let year = 1; year <= t; year++) {
    const interest = balance * (r / 100);
    balance += interest;
    schedule.push({
      year,
      interest: interest.toFixed(2),
      balance: balance.toFixed(2),
    });
  }
  return schedule;
}

//Line-by-Line Explanation:
//In the "let balance = p;" statement, We start our running total with the initial principal.

//In the "for (let year = 1; year <= t; year++)" statement, We loop once for every year in the term.

//The "const interest = balance * (r / 100);" statement, Calculates the interest based on the current balance (this is what makes it compound).

//The "balance += interest;" statement, Adds the new interest to the balance for the next year's calculation.

//The "schedule.push({...})" statement, Stores the data for that year into our array, using .toFixed(2) to keep the currency looking clean.

//Why use this?
//for Data Visualization: This returns an array of objects that is perfect for building a table or a chart in a UI.

//for Transparency: It shows exactly how much of the growth came from interest each year.

//If you are building a dashboard, the user doesn't just want the final number; they want to see how their money grows year by year. A loop allows us to generate a "growth schedule."

//This function calculates the growth of an investment year by year.
// It initializes an empty array called schedule to store the yearly breakdown and a variable balance to keep track of the current amount.
// The loop iterates from year 1 to t, calculating the interest for each year based on the current balance and adding it to the balance.
// Each year's data (year number, interest earned, and new balance) is pushed into the schedule array as an object.
// Finally, the function returns the complete growth schedule, which can be used for visualization or further analysis.

//Alternative 5: Using the The "Continuous Compounding" (The e Method)

JavaScript;
function continuousInterest(p, r, t) {
  return p * Math.exp((r / 100) * t);
}

//Line-by-Line Explanation:
// This "Math.exp(...)" statement raises the constant e (approx 2.718) to the power of the argument provided.

// This "(r / 100) * t" statement represents the rate multiplied by time, which is the exponent for the continuous growth formula: A=Pe^(rt), where A is the amount after interest, P is the principal, r is the annual interest rate, and t is the time in years.

//Why use this?
//for Mathematical Precision: This is the maximum limit of what compound interest can achieve.

//for Conciseness: It uses the built-in Math.exp() "(e^x)", which is faster than Math.pow for specific types of growth modeling.

//In high-level finance (like some derivatives or theoretical physics), interest is assumed to compound every "infinitesimal" second. This uses the constant e (Euler's number).

//This function calculates the amount after applying continuous compounding interest.
// It takes the principal (p), rate of interest (r), and time (t) as parameters, and uses the formula A = Pe^(rt) to compute the final amount.
// The Math.exp() function is used to calculate e raised to the power of (r/100 * t), which represents the continuous growth factor.
// This method is particularly useful in scenarios where interest is compounded an infinite number of times per year, providing a more accurate representation of growth over time compared to simple or regular compound interest calculations.

//In conclusion, these different implementations of interest calculators demonstrate various approaches to calculating interest based on different compounding methods and user needs. Whether you need a simple calculation for quick estimates or a more detailed breakdown for financial planning, these functions can be adapted to suit your requirements. The choice of which method to use depends on the specific use case and the level of detail or accuracy required for the interest calculations. They provide a solid foundation for building more complex financial applications or for educational purposes to understand how interest works in programming.
