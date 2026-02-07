//* ==== HOISTING ==== *//

//* Definition:
//? Hoisting is a mechanism where variable and function declarations are "lifted" 
//? to the top of their scope during the Creation Phase of the Execution Context.
//? IMPORTANT: Only declarations are hoisted, NOT initializations (assignments).

//* 1. Function Declarations:
//? Fully hoisted. You can call them before they appear in the code.
greet(); // Output: "Hello!"
function greet() { console.log("Hello!"); }

//* 2. 'var' Variables:
//? Hoisted and initialized as 'undefined'.
console.log(user); // undefined
var user = "Alice";

//* 3. 'let' and 'const' Variables:
//? They are hoisted but NOT initialized.
//? Accessing them before declaration causes a ReferenceError.
// console.log(age); // ReferenceError
let age = 25;

//* 4. Function Expressions & Arrow Functions:
//? They follow the rules of the variable keyword (var, let, or const) they use.
// sayHi(); // TypeError if 'var', ReferenceError if 'let/const'
var sayHi = () => { console.log("Hi!"); };

//* 5. Classes:
//? Hoisted but uninitialized (behave like let/const).

//* The Temporal Dead Zone (TDZ):
//? The period of time/zone between the start of a scope and the actual line of declaration.
//? The TDZ exists for let, const, and classes.

//* Summary of "The Why":
//! During Creation Phase:
//! - JS Engine scans for keywords like function, var, let, const.
//! - Functions: Stored with full code.
//! - var: Stored as undefined.
//! - let/const: Stored as "uninitialized" (TDZ).

//! During Execution Phase:
//! - Engine runs code line by line.
//! - When it hits the assignment, it fills the memory with the actual value.
