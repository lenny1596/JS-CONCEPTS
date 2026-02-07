//* Hoisting:
//? It's a mechanism where variables and function declarations are moved to the top of their scope.
//? IMPORTANT: Only declarations are hoisted, NOT initializations (assignments).

//? 1. Function Declarations: 
//?    - Fully hoisted. You can call them before they are written.
greet(); // "Hello!"
function greet() { console.log("Hello!"); }

//? 2. Function Expressions & Arrow Functions:
//?    - They follow variable hoisting rules.
//?    - If declared with 'var', they are 'undefined'. If 'let/const', they are in the TDZ.
// sayHi(); // TypeError: sayHi is not a function (it's undefined)
var sayHi = function() { console.log("Hi!"); };

//? 3. 'var' variables:
//?    - Hoisted and initialized as 'undefined'.
console.log(userName); // undefined
var userName = "John Doe";
console.log(userName); // John Doe

//? 4. 'let' and 'const' variables:
//?    - THEY ARE HOISTED, but NOT initialized.
//?    - They enter the Temporal Dead Zone (TDZ) until the line they are declared on is executed.
// console.log(userAge); // ReferenceError: Cannot access 'userAge' before initialization
let userAge = "21";

//? 5. Class Declarations:
//?    - Like let/const, they are hoisted but remain uninitialized (in TDZ).

//! Summary of "The Why":
//! During the Creation Phase of the Execution Context:
//! - GEC/FEC scans the code for declarations.
//! - Function declarations are stored with their full content.
//! - 'var' variables are stored and set to 'undefined'.
//! - 'let', 'const', and Classes are stored but marked as "uninitialized".

//! During the Execution Phase:
//! - Code runs line by line.
//! - When the engine hits the line where 'let' or 'const' is assigned, the TDZ ends for that variable.
