//* ==== DEFINED, UNDEFINED & TDZ ==== *//

//* 1. Not Defined vs. Undefined:
//? They are two completely different things in JavaScript.

//? Not Defined (ReferenceError):
// - Occurs when you try to access a variable that has never been declared.
// - The JavaScript engine (Execution Context) did not allocate any memory for it during the creation phase.

//? Undefined:
// - It is a special value and a primitive type in JS.
// - It means a variable has been declared, but has not yet been assigned a value.
// - The JS engine allocated memory for it and initialized it with `undefined` during the creation phase.

//* Example (Not Defined vs Undefined):
console.log(a); // ReferenceError: a is not defined
a = 10; // No declaration keyword (var, let, const)

console.log(b); // undefined
var b = 20; // Declared with var, so it is hoisted and initialized with undefined

//* 2. Hoisting & Memory Allocation:
//? All declarations (var, let, const) are hoisted, but they behave differently:

// - var:
//   - Hoisted and initialized with `undefined`.
//   - Accessible before its actual line of code (though value will be undefined).

// - let & const:
//   - Hoisted but NOT initialized with any value.
//   - They enter the "Temporal Dead Zone" (TDZ) immediately upon memory allocation.
//   - Accessing them before initialization throws a ReferenceError.

//* Example (let/const Hoisting):
console.log(c); // ReferenceError: Cannot access 'c' before initialization
let c = 10;

//* 3. Temporal Dead Zone (TDZ):
//? The TDZ is the period between the start of the execution context (memory allocation)
//? and the actual line where the variable is initialized.

// - Why does it exist?
//   - To catch bugs and encourage developers to declare variables before using them.
//   - To make the code more predictable and prevent accidental usage of `undefined`.

/* 
  Visualizing TDZ:
  {
    --- TDZ for 'x' starts ---
    console.log(x); // ReferenceError
    let x = 5;      // TDZ for 'x' ends
    console.log(x); // 5
  }
*/

//* 4. Block Scope Precedence:
//? let and const are block-scoped. Inside a block, the local declaration takes
//? precedence over the outer/global scope, even if the local one is still in TDZ.

//* Example:
let d = 10; // Global/Outer scope
{
  // console.log(d); // 10 (If the line below didn't exist, this would work)

  console.log(d); // ReferenceError: Cannot access 'd' before initialization
  let d = 20; // This local 'd' shadows the outer 'd' and creates a TDZ here.
}

//* 5. Strict Mode:
//? Strict Mode is a way to opt in to a restricted variant of JavaScript.
//? It makes it easier to write "secure" JavaScript by catching common coding bloopers.

//* How to use it:
// 1. Script Level: Add "use strict"; at the very top of your JS file.
// 2. Function Level: Add "use strict"; at the top of a function body.

//* Why use it (Key Benefits):
// - Prevents Global Variable Leaks:
//   - Without strict mode, assigning a value to an undeclared variable creates a global variable.
//   - With strict mode, it throws a ReferenceError.
// - Eliminates "this" coercion:
//   - In non-strict mode, `this` inside a function defaults to the global object (window).
//   - In strict mode, it remains `undefined`.
// - Catches Silent Errors:
//   - Throws errors for things that would otherwise fail silently (e.g., assigning to read-only properties).
// - Future-Proofing:
//   - Reserves certain keywords (like `interface`, `package`, `private`) for future JS versions.

//* Example (Global Variable Leak):
// "use strict";
// x = 10; // ReferenceError: x is not defined

function strictFunction() {
  "use strict";
  y = 20; // ReferenceError: y is not defined
}

//! Summary:
//! - Not Defined = No memory allocated (Missing declaration).
//! - Undefined = Memory allocated, placeholder value assigned (Default for var).
//! - TDZ = State for let/const where memory is allocated but access is forbidden until initialization.
//! - Hoisting = The process where the JS engine sets aside memory for declarations before execution.
//! - Best Practice: Always define variables at the top of their scope to avoid TDZ issues.
//! - Strict Mode = A stricter version of JS that catches bugs early.
//! - Use it to prevent accidental global variables and write cleaner code.
//! - Modern ES6 Modules and Classes are in strict mode by default!.
