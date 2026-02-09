// 1st example
console.log(a); // RE: a is not defined
a = 10;

// 2nd example
console.log(b); // undefined
var b = 10;

// //? Undefined and not defined are two different things.
// //? 1st example, it is throwing error because we haven't used any keyword (var, let, const) to declare a variable.
// //? the EC did not allocate memory for the variable during creation phase.

// //? 2nd example, it is not throwing error because we used var keyword to declare a variable.
// //? the EC allocated memory for the variable during creation phase.

// 3rd example
console.log(c); // RE: cannot access 'a' before initialization
let c = 10;

//? the EC allocated memory for the variable during creation phase.
//? but the variable is not initialized with undefined.

//? var, let and const. All support hoisting but there is a difference:
//? var is initialized with undefined in creation phase by EC.
//? let and const, are not initialized with undefined (or any value),
//? they stay in TDZ (Temporal Dead Zone) until they are initialized.

// 4th example
let d = 10;
{
  console.log(d); // 10
  let d = 20; // RE: cannot access 'd' before initialization
}

//? even though, we had defined 'd' in global scope,
//? let and const have block scope too. Which is why,
//? logging 'd' before re-assigning it to a new value is throwing error.
//? because here, block scope takes precedence over global scope.
//? and this is the reason why 'let' and 'const' variables were introduced in ES6.
//? so that it becomes necessary to first define a variable before using it and avoid falling back to TDZ.

//! Use strict mode
//? strict mode is a way to make your code more predictable and easier to debug.
// at the top of your script, add 'use strict';
