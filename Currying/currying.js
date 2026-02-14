//* ==== CURRYING ==== *//

//* Definition:
//? Currying is a functional programming technique where a function with multiple arguments is transformed
//? into a sequence of functions, each taking a single argument. Named after mathematician Haskell Curry.
//? It breaks down a function that takes multiple arguments into a chain of nested functions.

//* How Currying Works:
//? - Instead of calling a function with all arguments at once: func(a, b, c)
//? - You call it with one argument at a time: func(a)(b)(c)
//? - Each function returns another function until all arguments are collected
//? - The final function returns the actual result

//* Syntax Comparison:
// Normal function:
function add1(a, b, c) {
  return a + b + c;
}

// Curried function:
function add2(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add1(1, 2, 3)); // 6
console.log(add2(1)(2)(3)); // 6

//* Key Characteristics:
// - Uses Closures: Each nested function "remembers" the arguments passed to previous functions
// - Partial Application: You can pre-fill some arguments and get a new function back
// - Function Factory: Curried functions can create specialized versions of general functions
// - Returns a function at each step until all arguments are provided

//* Practical Example - Power Function:
function power(b) {
  return function (a) {
    return a ** b;
  };
}

const square = power(2); // Creates a function that squares a number
console.log(square); // [Function]
console.log(square(10)); // 100

const cube = power(3); // Creates a function that cubes a number
console.log(cube); // [Function]
console.log(cube(10)); // 1000

/* 
  How power() works:
  
  power(2) returns: function(a) { return a ** 2; }
  When we call square(10), it returns 10 ** 2 = 100
  
  power(3) returns: function(a) { return a ** 3; }
  When we call cube(10), it returns 10 ** 3 = 1000
  
  This demonstrates function reusability - one curried function creates multiple specialized functions!
*/

//* Benefits of Currying:
// 1. Function Reusability: Create specialized functions from general ones
// 2. Avoids Repeated Arguments: Pass commonly used arguments once
// 3. Function Composition: Build complex functions from simpler ones
// 4. Readable Code: Makes code more declarative and expressive
// 5. Partial Application: Pre-configure functions with some arguments

//* Use Cases:
// - Event Handlers: Pre-configure functions with specific parameters
// - Mathematical Operations: Create specialized math functions (add, multiply, power)
// - Data Transformation: Pipeline functions for processing data
// - Functional Libraries: Foundation for compose, pipe operations

//? This is also a higher-order function because it returns a function.
//? It can also take a function as an argument too.

//! Summary:
//! - Currying transforms multi-argument functions into nested single-argument functions
//! - Each call returns a function until all arguments are supplied
//! - Uses closures to "remember" previous arguments
//! - Enables function reusability and partial application
//! - Makes code more modular and composable

//Todo: problems on currying:
//todo: 1. calculate the discounted price of items.

function discountPercentage(discount) {
  return function (price) {
    return (price - (price * discount) / 100).toFixed(2);
  };
}

console.log(discountPercentage(10)(100)); // 90
console.log(discountPercentage(50)(200)); // 100
