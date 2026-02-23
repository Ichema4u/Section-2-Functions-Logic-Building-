//Voting Age Eligibility Checker

//Using the Simple Condition with Tenary Operator

function canVote(age) {
  return age >= 18 ? "Eligible" : "Not Eligible";
}

//This isa Clear and Concise Implementation of the Voting Age Eligibility Checker using a Ternary Operator. It checks if the age is 18 or above and returns "Eligible" if true, otherwise it returns "Not Eligible".
// It is a straightforward way to determine voting eligibility based on age.
// Beginner programmers can easily understand and implement this logic in their code.
// Best for simple binary choices.

//Alternative 1: Using Object Literal/(Mapping Pattern) in a Function

function canVote(age, country) {
  const rules = { UK: 18, USA: 18, Brazil: 16 };
  return age >= rules[country] ? "Eligible" : "Not Eligible";
}

//This implementation allows for different voting age requirements based on the country.
// It uses an object literal to store the voting age rules for different countries and checks the eligibility accordingly.
// This approach is more flexible/Scalable and can easily be extended to include more countries and their respective voting age requirements to the rules object without changing the core logic of the function.
// It is also clear and concise, making it easy for beginners to understand and implement in their code.
// This is the professional way to handle data-driven rules.

//Alternative 2: Using a Switch Statement

function canVote(age, country) {
  switch (country) {
    case "UK":
    case "USA":
      return age >= 18 ? "Eligible" : "Not Eligible";
    case "Brazil":
      return age >= 16 ? "Eligible" : "Not Eligible";
    default:
      return "Country not supported";
  }
}

//This implementation uses a switch statement to handle different countries and their respective voting age requirements.
// It checks the country and applies the appropriate age check for eligibility.
// This approach is clear and easy to read, especially when dealing with a limited number of cases.
// It is also straightforward for beginners to understand and implement in their code.
// Best for handling multiple discrete cases.

//Alternative 3: Using the "Detailed Feedback" Object

function getVotingStatus(age, country = "USA") {
  const rules = { UK: 18, USA: 18, Brazil: 16, UAE: 21 };
  const minAge = rules[country] || 18; // Default to 18 if country not found

  if (age >= minAge) {
    return { canVote: true, message: "You are eligible to vote!" };
  }

  const yearsLeft = minAge - age;
  return {
    canVote: false,
    message: `Not eligible. You can vote in ${yearsLeft} year(s).`,
  };
}

//Line-by-Line Explanation:
//  This "country = "USA" "statement is a Default Parameter. If the user doesn't provide a country, it assumes USA.

//In the "rules[country] || 18" statement, We look up the age in our object. If the country isn't there, we use 18 as a safe default.

//The "if (age >= minAge)" statement, Standard comparison logic.

//In the "return { ... }" statement, Instead of a string, we return an Object. This allows the UI to easily check response.canVote for styling (like making the box green or red).

//The "yearsLeft = minAge - age" statement is a Simple math to provide personalized feedback.

//Why use this?
//User Experience (UX): It provides a countdown, which is much more engaging for a user interface.

//Safety: The || 18 acts as a "fallback" so the code doesn't crash if someone enters a country not in your list.

//In a real-world registration form, just saying "Not Eligible" isn't very helpful.
// Users want to know why or how much longer they have to wait. This approach gives them that information in a clear, structured way that can be easily used in the frontend.

//Alternative 4: The "Functional Filter" (Bulk Checking)

const citizens = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 16 },
  { name: "Charlie", age: 19 },
];
const voters = citizens.filter((person) => person.age >= 18);

//Line-by-Line Explanation:
//The "const citizens = [...]" statement is An array of objects representing people and their ages.

//The ".filter(...)" statement is A built-in array method that goes through every item.

//The "person => person.age >= 18" statement is A callback function. If this returns true, the person is kept in the new voters array.

//Why use this?
//for efficiency: It processes an entire list in one line.
//Immutability: It creates a new array of voters without changing the original list of citizens.

//If you have a list of people (like a classroom or a database) and you want to separate those who can vote from those who can't, use .filter(). It's clean, efficient, and perfect for this kind of task.
// This is a common pattern in real-world applications where you need to process and filter data based on certain criteria.

//Alternative 5: The "Boolean Flag" (Cleanest Logic)

function isEligible(age) {
  return age >= 18;
}

// Usage in a real UI
// submitButton.disabled = !isEligible(userAge);

//Line-by-Line Explanation:
//Ther "return age >= 18;" stataement is a Comparison Expression. It naturally evaluates to either true or false, so you don't even need an if or a ?.

//Why use this?
//Minimalism: It avoids "Magic Strings" like "Eligible". If you ever change the text to "Qualified", you only have to change the UI code, not the logic code.

//Logic Reuse: You can use this boolean in if statements elsewhere in your app.

// Sometimes you don't need a string; you just need a true or false to enable or disable a button on a website.

//This is the most professional way to handle eligibility checks in a real application.
// The function is simple and returns a boolean, which can be easily used to control UI elements or other logic without worrying about string comparisons.
// It also promotes separation of concerns, where the logic is separate from the presentation.

//In summary, the "Boolean Flag" approach is the cleanest and most efficient way to check voting eligibility. It avoids unnecessary strings and allows for easy integration with UI elements, making it the best choice for real-world applications.
