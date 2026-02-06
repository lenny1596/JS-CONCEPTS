//* Execution Context (EC):
// - Execution Context is the environment in which JavaScript code is evaluated and executed.
// - Javascript is a single-threaded, synchronous language (executes one command at a time in a specific order).
// - EC is created whenever code is run (initially for the global script, then for every function call).

// - EC Components (Conceptually):
//?   1. Memory Component (Variable Environment): Where variables and functions are stored as key-value pairs.
//?   2. Code Component (Thread of Execution): Where code is executed line by line.

// - EC also manages:
//?   - Lexical Environment:
//     - "Lexical" means "in relation to the hierarchy". It refers to where the code is physically written.
//     - Every EC has a Lexical Environment which consists of:
//       1. Local Memory (Variable Environment).
//       2. A reference to the Lexical Environment of its Parent (Outer Environment).
//?   - Scope Chain:
//     - The process of looking for a variable. If JS can't find a variable in the local memory,
//       it uses the reference to look into the parent's lexical environment.
//     - This continues up the chain until it reaches the Global EC.
//     - If the variable isn't found even in the Global EC, it throws a ReferenceError.
//?   - 'this' Binding:
//     - In the Global EC, 'this' refers to the global object (window in browsers).
//     - In a Function EC, the value of 'this' depends on HOW the function is called:
//       1. Simple Call: 'this' is the global object (or undefined in strict mode).
//       2. Method Call: 'this' refers to the object the method is called on (obj.func()).
//       3. Explicit Binding: Using .call(), .apply(), or .bind() to manually set 'this'.
//       4. Arrow Functions: They DON'T have their own 'this'. They inherit 'this' from their Lexical Parent.

// - There are 3 types of EC:
//?   1. Global Execution Context (GEC): Created by default; one per program. Creates the 'window' object (in browsers).
//?   2. Function Execution Context (FEC): Created whenever a function is invoked.
//?   3. Eval Execution Context: Created when code is executed inside an eval() function.

// - The 2 Main Phases of EC:
//?   1. Creation Phase (Memory Creation):
//      - The JS engine scans the code and allocates memory for variables and functions.
//!      - Hoisting:
//        - It's a mechanism where variables and function declarations are moved to the top of their scope.
//        - Function declarations are fully hoisted (you can call them before they are written).
//        - 'var' variables are hoisted and initialized as 'undefined'.
//        - 'let' and 'const' are hoisted but NOT initialized.
//!      - Temporal Dead Zone (TDZ):
//        - The period between the start of the execution of the scope and the point where 'let/const' is initialized.
//        - If you try to access a 'let/const' variable in the TDZ, JS throws a ReferenceError.
//        - It's called "Temporal" because it's a zone of TIME, not just location.
//?   2. Execution Phase:
//      - Code is executed line by line.
//      - Variables are assigned their actual values.
//      - Functions are invoked (which creates new FECs).

//? - Execution Context Stack (Call Stack):
//   - Follows a LIFO (Last In, First Out) structure.
//   - GEC is always at the bottom of the stack.
//   - When a function is called, its FEC is pushed onto the stack.
//   - When a function returns/finishes, its FEC is popped off the stack, and control returns to the previous EC.

//? - Garbage Collection:
//   - Once an EC is popped off the stack, its memory is usually eligible for garbage collection (cleanup).
//   - The JS engine automatically deallocates memory that is no longer reachable.
//   - This is an automated process, not strictly a "phase" of the EC itself.
