//* ==== EXECUTION CONTEXT (EC) ==== *//

//* Definition:
//? Execution Context is the environment in which JavaScript code is evaluated and executed.
//? It's like a "box" or "container" that holds everything needed to run a piece of code.

//* Key Characteristics:
// - Single-Threaded: JS does one thing at a time.
// - Synchronous: JS executes code in a specific order (top to bottom).
// - Creation: An EC is created whenever a script starts or a function is called.

//* EC Components (The "Box" Contents):
// 1. Memory Component (Variable Environment):
//    - Stores variables and functions as key-value pairs.
// 2. Code Component (Thread of Execution):
//    - Where the actual code is executed line by line.

//* Advanced Management:
// - Lexical Environment: 
//   - Includes the Local Memory + a reference to the Parent's Lexical Environment.
//   - "Lexical" refers to where the code is physically written.
// - Scope Chain:
//   - The mechanism of looking up variables in parent environments if not found locally.
// - 'this' Binding:
//   - Determines the value of 'this' based on the call site (Global, Method, Explicit, or Arrow).

//* Types of Execution Context:
// 1. Global Execution Context (GEC): The default context where code first starts executing.
// 2. Function Execution Context (FEC): Created every time a function is invoked.
// 3. Eval Execution Context: Created inside an eval() function (rarely used).

//* The 2 Main Phases:
// Step 1: Creation Phase (Memory Creation)
//   - JS scans the code and allocates memory.
//   - Variables (var) are set to 'undefined'.
//   - Functions are stored entirely.
//   - Hoisting happens here.
//   - TDZ is created for let/const.

// Step 2: Execution Phase
//   - Code is executed line by line.
//   - Variables are assigned actual values.
//   - Functions are executed.

//* Lifecycle Summary:
//! - Create GEC -> Push to Call Stack -> Memory Phase -> Execution Phase -> (Repeat for Functions) -> Pop from Stack.
//! - Once an EC is popped, it is eligible for Garbage Collection (Memory Cleanup).
