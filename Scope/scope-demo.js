// //* 1st example - scope
// global variables
var globalVar = 10;
let globalLet = 20;
const globalConst = 30;

function print() {
  // local variables
  var localVar = 5;
  let localLet = 15;
  const localConst = 25;

  console.log(globalVar, globalLet, globalConst); // 10 20 30
  console.log(localVar, localLet, localConst); // 5 15 25
}

console.log(globalVar, globalLet, globalConst); // 10 20 30
print();
console.log(localVar, localLet, localConst);
//! ReferenceError: localVar is not defined,
//! ReferenceError: localLet is not defined,
//! ReferenceError: localConst is not defined

//* 2nd example - scope chain
var a = 10;
let b = 20;
const c = 30;

function funcScopeDemo() {
  var a = "ten";
  let b = "twenty";
  console.log(`Inside print function`);
  console.log(a, b, c);
  console.log(`----------`);

  function innerFunc() {
    var a = "one";
    console.log(`Inside inner function`);
    console.log(a, b, c);
  }
  innerFunc();
}

console.log(a, b, c);
funcScopeDemo();
