//* 1st example
let a = "global";

function outerFn() {
  let b = "outer";
  return function innerFn() {
    let c = "inner";
    return `${a} -> ${b} -> ${c}`;
  };
}

const show = outerFn();
console.log(show);
const printShow = show();
console.log(printShow);

//* 2nd example
function cart() {
  let items = 0;
  return {
    addItem: () => items++,
    removeItem: () => items--,
    getItems: () => items,
  };
}

const shop = cart();
console.log(shop.getItems());
shop.addItem();
console.log(shop.getItems());
shop.addItem();
console.log(shop.getItems());

//* 3rd example
function generateId(id) {
  return function () {
    return `A_2023_${id++}`;
  };
}

const getId = generateId(99);
console.log(getId());
console.log(getId());
