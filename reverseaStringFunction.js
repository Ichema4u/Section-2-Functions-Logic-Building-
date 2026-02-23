//Reverse a String Function

//using the Split, Reverse, Join

function reverse(str) {
  return str.split("").reverse().join("");
}
//This is the Most common and easiest way to reverse a string in JavaScript.
// It works by splitting the string into an array of characters, reversing the array, and then joining it back into a string. it is a simple and efficient way to reverse a string in JavaScript. It is Clean.
// The Split-Reverse-Join is the industry standard for daily tasks. It is best for Standard Coding, The most readable and reliable for everyday use.
// However, modern JavaScript and computer science principles offer even more robust ways to handle this, especially when dealing with memory efficiency or special characters (like emojis).

//Alternative 1: Using a for Loop Backwards

function reverse(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// This Shows manual logic. It iterates through the string from the end to the beginning, appending each character to the result string.
// This method is more verbose than using built-in methods but demonstrates a clear understanding of string manipulation and iteration in JavaScript.
// It is also efficient, with a time complexity of O(n).
// The Backwards Loop is a favorite for interview whiteboard sessions.
// However, modern JavaScript and computer science principles offer even more robust ways to handle this, especially when dealing with memory efficiency or special characters (like emojis).

//Alternative 2: Using Reduce

function reverse(str) {
  return str.split("").reduce((acc, char) => char + acc, "");
}
// This method uses the reduce function to accumulate the characters in reverse order.
// It splits the string into an array of characters and then uses reduce to concatenate each character in reverse order.
// This approach is more functional and can be less intuitive for those familiar with traditional loops, but it is a valid and efficient way to reverse a string in JavaScript. It is also efficient, with a time complexity of O(n).
// The Reduce method is a more functional programming style and can be a good choice for those who prefer that paradigm.
// However, modern JavaScript and computer science principles offer even more robust ways to handle this, especially when dealing with memory efficiency or special characters (like emojis).

//Alternative 3: Using The Recursive Approach

function reverse(str) {
  if (str === "") return "";
  return reverse(str.substr(1)) + str.charAt(0);
}

//Line-by-Line Explanation:
//In the "if (str === "") return "";" statement which is The Base Case. Every recursive function needs an "exit." If the string is empty, stop calling the function.

// This "str.substr(1)" statement grabs the entire string except for the first character.

// This "str.charAt(0)" statement grabs just the first character.

// The "return reverse(...) + ..." function calls itself with the shorter string and puts the original first character at the very end. This happens repeatedly until the string is reversed.

//Why use this?
//for Elegance: It follows a mathematical logic.

//for Interview Prep: High-level engineering interviews often ask for recursive solutions to test your understanding of the Call Stack.

//Recursion is an elegant way to reverse a string by "peeling off" the first character and sticking it to the end of the rest of the reversed string.
// It is a more mathematical and less practical approach compared to using built-in methods or loops, but it demonstrates a deep understanding of how functions can call themselves to solve problems.
// It is a Pure functional approach; looks "smart" in interviews.
// However, it can lead to stack overflow errors for very long strings due to too many recursive calls. Also, modern JavaScript and computer science principles offer even more robust ways to handle this, especially when dealing with memory efficiency or special characters (like emojis).

//Alternative 4: Using The Spread Operator and Reverse (Modern ES6)

function reverse(str) {
  return [...str].reverse().join("");
}

//Line-by-Line Explanation:
// The Spread Operator "[...str]" unpacks every character of the string into a new array.

// This ".reverse()" statement Reverses that array in place.

// This ".join("")" statement Stitches the array back into a single string.

//Why use this?
//Unicode Safety: split("") can sometimes break complex characters or emojis. The spread operator [...] handles "surrogate pairs" (like 🍕) more reliably.

//Brevity: It is incredibly short and clean.

//This is a modern twist on your Recursive approach. It feels more "JavaScripty" and avoids the explicit split("") method. It is a great choice for most use cases, especially when dealing with Unicode characters. it is also efficient, with a time complexity of O(n). Although it is a bit more modern and less traditional than the Split-Reverse-Join method, it is a valid and efficient way to reverse a string in JavaScript.
// It is best for General Purpose. It has the Cleanest syntax and has better support for Emojis and complex characters.

// drawback is that it may be less familiar to some developers, especially those who are new to JavaScript or come from a different programming background.

//Alternative 5: Using The "In-Place" Swap (Memory Optimized)

function reverse(str) {
  let arr = str.split("");
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]]; // Swap
    left++;
    right--;
  }
  return arr.join("");
}

//Line-by-Line Explanation:
//The "let left = 0;", "right = arr.length - 1;" statements Sets two "pointers"— one at the start, one at the end.

// The "while (left < right)" loop runs until the two pointers meet in the middle.

// This "[arr[left], arr[right]] = [arr[right], arr[left]]" statement is Destructuring Assignment. It’s a modern JS way to swap two variables without needing a "temp" variable.

// This "left++; right--;" statement Moves the pointers closer to the middle.

//Why use this?
//for Efficiency: It only iterates through half of the string, making it theoretically twice as fast as a standard loop.

//in Low Memory: It modifies the array in place rather than building a new string character by character.

//If you were dealing with a massive string (millions of characters), creating new strings in a loop (like in your result += str[i] example) is slow because strings are "immutable" (cannot be changed, only recreated). Converting to an array and swapping the ends is faster.
// It is best for Large Strings.
// It is more memory efficient and very large datathan building a new string character by character, as it modifies the array in place.
// It is also efficient, with a time complexity of O(n/2) which simplifies to O(n).
// However, it is more complex and less intuitive than using built-in methods or a simple loop, and it may not be necessary for most use cases.

//In summary, there are multiple ways to reverse a string in JavaScript, each with its own advantages and disadvantages. The Split-Reverse-Join method is the most common and straightforward, while the for loop and reduce methods offer more manual control. The recursive approach is elegant but can lead to stack overflow errors for long strings. The spread operator method is modern and handles Unicode characters better but may be less familiar to some developers. Ultimately, the choice of method depends on the specific use case and personal preference.
