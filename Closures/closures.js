//* ==== CLOSURES ==== *//

//* 1. Definition:
//? A closure is the combination of a function bundled together (enclosed) with references 
//? to its surrounding state (the lexical environment). In simpler terms, a closure 
//? gives you access to an outer function's scope from an inner function.

//? In JavaScript, closures are created every time a function is created, at function creation time.

//* 2. How Closures Work (Lexical Scoping):
//? When an inner function is defined inside an outer function, the inner function 
//? "remembers" the environment in which it was created. This means it has access 
//? to variables from its own scope, the outer function's scope, and the global scope.

//? Crucially, this access persists even after the outer function has finished executing.
//? The inner function forms a "closure" over the variables of its outer function.

//* Example 1 (Accessing Outer Scope):
let a = "global";

function outerFn() {
  let b = "outer";
  return function innerFn() {
    let c = "inner";
    // innerFn closes over 'a' (global) and 'b' (outerFn's scope)
    return `${a} -> ${b} -> ${c}`;
  };
}

const show = outerFn(); // outerFn executes and returns innerFn. 'b' is still accessible.
console.log(show());    // Output: "global -> outer -> inner"


//* 3. Data Encapsulation / Private Variables:
//? Closures are excellent for creating private variables and methods, mimicking 
//? the concept of encapsulation found in other object-oriented languages.
//? The inner functions retain access to the outer function's scope, but the 
//? outer variables are not directly exposed to the outside world.

//* Example 2 (Shopping Cart - Private 'items'):
function cart() {
  let items = 0; // 'items' is private to the cart closure
  return {
    addItem: () => items++,      // These methods close over 'items'
    removeItem: () => items--,
    getItems: () => items,
  };
}

const shop = cart();
console.log(shop.getItems()); // 0
shop.addItem();
console.log(shop.getItems()); // 1
shop.addItem();
console.log(shop.getItems()); // 2
// console.log(shop.items); // undefined - 'items' is not directly accessible


//* 4. Maintaining State & Factory Functions:
//? Closures allow you to create functions that maintain a persistent state 
//? across multiple calls, making them ideal for factory functions or counters.

//* Example 3 (ID Generator):
function generateId(initialId) {
  let id = initialId; // 'id' is private and maintains its state
  return function () {
    return `A_2023_${id++}`;
  };
}

const getId = generateId(99); // 'getId' closure starts with id = 99
console.log(getId());       // Output: "A_2023_99"
console.log(getId());       // Output: "A_2023_100" (id has been incremented)


//* 5. Common Use Cases:
// - Data Privacy/Encapsulation (as seen in Example 2)
// - Currying (transforming a function into a sequence of functions, each taking one argument)
// - Memoization (caching function results)
// - Event Handlers (maintaining access to specific variables when event fires)
// - Iterators and Generators (though often implemented with more specialized constructs now)


//* 6. Important Considerations:
//? While powerful, closures can sometimes lead to increased memory consumption 
//? if not used carefully, as the outer function's scope variables are kept in memory.
//? Modern JavaScript engines are optimized to handle this efficiently, but it's 
//? good to be aware of the underlying mechanism.


//! Summary:
//! - Closures = Function + its lexical environment (remembering outer scope).
//! - Key Feature = Access to outer function's variables even after it returns.
//! - Use Cases = Data privacy, state management, factory functions, currying, etc.
//! - Essential for understanding advanced JS patterns and functional programming.
