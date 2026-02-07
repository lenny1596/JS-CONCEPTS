//* ==== CALL STACK ==== *//

//* Definition:
//? The Call Stack is a mechanism used by the JavaScript engine to keep track of its place in a script 
//? that calls multiple functions. It manages the "Execution Contexts" of your code.
//? Think of it as a "Todo List" for the JS engine.

//* Key Characteristics:
// - JavaScript is Single-Threaded: It has only ONE Call Stack, meaning it can only do one thing at a time.
// - LIFO Structure: It follows the "Last In, First Out" principle.
//   - The last function pushed onto the stack is the first one to be popped off (completed).

//* How it works (The Lifecycle):
// 1. Global Execution Context (GEC):
//    - When you run a script, the GEC is created and pushed to the bottom of the stack.
// 2. Function Invocation (Push):
//    - Every time a function is called, a new "Function Execution Context" is created and PUSHED onto the top of the stack.
// 3. Function Completion (Pop):
//    - When a function finishes (returns a value or hits the end), its context is POPPED off the top.
//    - The engine then moves to the next context below it.

//* Example Code:
function first() {
    console.log("Inside First");
    second();
    console.log("Back in First");
}

function second() {
    console.log("Inside Second");
}

first();

/* 
  Visualizing the Stack for the code above:
  
  Step 1: [ GEC ]                     <-- Script starts, GEC pushed.
  Step 2: [ first(), GEC ]            <-- first() called, pushed.
  Step 3: [ second(), first(), GEC ]  <-- second() called inside first(), pushed.
  Step 4: [ first(), GEC ]            <-- second() finishes, popped.
  Step 5: [ GEC ]                     <-- first() finishes, popped.
  Step 6: [ ]                         <-- Script finishes, GEC popped.
*/

//* Stack Overflow:
//? This happens when the Call Stack exceeds its maximum size. 
//? Usually caused by "Infinite Recursion" (a function calling itself without a base case).

/* 
  Example of Stack Overflow:
  function crash() {
      crash(); // Calling itself forever
  }
  crash(); 
  
  Error: RangeError: Maximum call stack size exceeded
*/

//! Summary:
//! - Call Stack = Manager of Execution Contexts.
//! - Bottom of Stack = Always the Global Execution Context (GEC).
//! - Top of Stack = The function currently being executed.
//! - If the stack is empty, JavaScript has nothing left to do.
