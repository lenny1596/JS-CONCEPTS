// normal function
function add1(a, b, c) {
  return a + b + c;
}

// currying
function add2(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

console.log(add1(1, 2, 3)); // 6
console.log(add2(1)(2)(3)); // 6

//* demo:

function power(b) {
  return function (a) {
    return a ** b;
  };
}

const square = power(2);
console.log(square);
console.log(square(10));

const cube = power(3);
console.log(cube);
console.log(cube(10));
