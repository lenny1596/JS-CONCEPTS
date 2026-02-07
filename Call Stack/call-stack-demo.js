var userName = "John Doe";
var userAge = "21";
console.log(`user name: ${userName}`);
console.log(`user age: ${userAge}`);

greetUser(userName);

function greetUser(name) {
  console.log(`***** FN Start *****`);
  var greet = "I hope you are having a nice day";
  console.log(`Hello, ${name}. ${greet}`);
  var currentYear = 2026;
  const yearOfBirth = birthYearFn(currentYear, userAge);
  console.log(`***** FN End *****`);
  return `You were born in ${yearOfBirth}`;
}

function birthYearFn(currentYear, userAge) {
  console.log(`Calculating the birth year`);
  return currentYear - userAge;
}

var birthYear = greetUser(userName);
console.log(birthYear);

// call stack example
function foo() {
  console.log("Inside Foo");
}

function bar() {
  foo();
  console.log("Inside Bar");
}

function baz() {
  bar();
  console.log("Inside Baz");
}

baz();

// recursive function call stack example
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(5));

// 1. The function `factorial` is defined with a parameter `n`.
// 2. The function checks if `n` is equal to 0.
//    - If `n` is 0, the function returns 1.
//    - If `n` is not 0, the function proceeds to the next step.
// 3. The function calls itself recursively with `n - 1` as the argument.
// 4. The result of the recursive call is multiplied by `n`.
// 5. The final result is returned.

// - `factorial(5)`:
//   - Step 1: The function is called with `n = 5`.
//   - Step 2: `n` is not equal to 0, so the function proceeds to the next step.
//   - Step 3: The function calls itself recursively with `n - 1 = 4`.
//   - Step 4: The result of the recursive call is multiplied by `5`.
//   - Step 5: The final result is returned, which is `5 * factorial(4)`.
//   - `factorial(4)`:
//     - Step 1: The function is called with `n = 4`.
//     - Step 2: `n` is not equal to 0, so the function proceeds to the next step.
//     - Step 3: The function calls itself recursively with `n - 1 = 3`.
//     - Step 4: The result of the recursive call is multiplied by `4`.
//     - Step 5: The final result is returned, which is `4 * factorial(3)`.
//     - `factorial(3)`:
//       - Step 1: The function is called with `n = 3`.
//       - Step 2: `n` is not equal to 0, so the function proceeds to the next step.
//       - Step 3: The function calls itself recursively with `n - 1 = 2`.
//       - Step 4: The result of the recursive call is multiplied by `3`.
//       - Step 5: The final result is returned, which is `3 * factorial(2)`.
//       - `factorial(2)`:
//         - Step 1: The function is called with `n = 2`.
//         - Step 2: `n` is not equal to 0, so the function proceeds to the next step.
//         - Step 3: The function calls itself recursively with `n - 1 = 1`.
//         - Step 4: The result of the recursive call is multiplied by `2`.
//         - Step 5: The final result is returned, which is `2 * factorial(1)`.
//         - `factorial(1)`:
//           - Step 1: The function is called with `n = 1`.
//           - Step 2: `n` is not equal to 0, so the function proceeds to the next step.
//           - Step 3: The function calls itself recursively with `n - 1 = 0`.
//           - Step 4: The result of the recursive call is multiplied by `1`.
//           - Step 5: The final result is returned, which is `1 * factorial(0)`.
//           - `factorial(0)`:
//             - Step 1: The function is called with `n = 0`.
//             - Step 2: `n` is equal to 0, so the function returns 1.
//             - The final result is returned, which is `1`.
//           - The result of `factorial(1)` is `1`.
//         - The result of `factorial(2)` is `2 * 1 = 2`.
//       - The result of `factorial(3)` is `3 * 2 = 6`.
//     - The result of `factorial(4)` is `4 * 6 = 24`.
//   - The result of `factorial(5)` is `5 * 24 = 120`.
