//* ==== SCOPE ==== *//

//* Definition:
//? Scope refers to the visibility and accessibility of variables and functions within different parts of a program.
//? It determines which parts of the code can access and modify variables.

//* Key Principles:
// - Controls variable lifetime: When a scope ends, its variables are eligible for garbage collection.
// - Essential for preventing naming conflicts and organizing code.

//* Types of Scope:

//* 1. Global Scope:
//? Variables and functions declared outside any function or block.
//- Accessible from anywhere in the code.
//- Pollution: Can lead to naming conflicts if too many variables are global.
var globalVar = "I'm global";
function globalFunc() {
  console.log("I'm a global function");
}

//* 2. Function Scope (Local Scope for `var`):
//? Variables declared with `var` inside a function are only accessible within that function.
//- Each function call creates a new function scope.
function funcScopeDemo() {
  var functionScopedVar = "Only inside function";
  console.log(functionScopedVar);
}
funcScopeDemo();
// console.log(functionScopedVar); // ReferenceError: functionScopedVar is not defined

//* 3. Block Scope (Local Scope for `let` and `const`):
//? Variables declared with `let` and `const` inside a block `{}` are only accessible within that block.
//- Blocks include `if` statements, `for` loops, and simple curly braces.
//- Helps prevent variable leakage and improves code predictability.
if (true) {
  let blockScopedLet = "Only inside block (let)";
  const blockScopedConst = "Only inside block (const)";
  console.log(blockScopedLet);
  console.log(blockScopedConst);
}
// console.log(blockScopedLet); // ReferenceError: blockScopedLet is not defined
// console.log(blockScopedConst); // ReferenceError: blockScopedConst is not defined

//* 4. Lexical Scope (Static Scope):
//? Scope that is determined by the physical placement of the code during authoring (compile time).
//- Inner functions can access variables of their outer (parent) functions.
//- It's called "lexical" because it's based on where you *write* the code.

function outer() {
  let outerVar = "I am from outer";
  function inner() {
    console.log(outerVar); // inner can access outerVar due to lexical scope
  }
  inner();
}
outer();

//* The Scope Chain:
//? The mechanism JavaScript uses to look for variables.
//- When a variable is referenced, JS first looks in the current scope.
//- If not found, it looks in the immediate outer (parent) lexical scope.
//- This continues upwards until it reaches the global scope.
//- If the variable is still not found, a `ReferenceError` is thrown.

//* Closures:
//? A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment).
//? In simpler terms: an inner function remembers and can access variables from its outer (parent) scope,
//? even after the outer function has finished executing.
//- A direct consequence of lexical scoping.
//- Powerful for creating private variables and maintaining state.

function createCounter() {
  let count = 0; // 'count' is in the lexical environment of createCounter
  return function increment() {
    count++;
    console.log(count);
  };
}
const counter = createCounter(); // createCounter finishes, but increment still remembers 'count'
counter(); // Output: 1
counter(); // Output: 2

//* Variable Keywords and Scope:
//? - `var`: Function-scoped (or global if outside a function). No block scope.
//? - `let`: Block-scoped. Cannot be redeclared in the same scope.
//? - `const`: Block-scoped. Must be initialized and cannot be reassigned.

//! Summary:
//! - Scope defines variable accessibility.
//! - Global, Function (var), Block (let/const), and Lexical are the main types.
//! - The Scope Chain is how JS resolves variable lookups.
//! - Closures are functions that "remember" their lexical environment.
