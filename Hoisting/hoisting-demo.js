console.log(`user name: ${userName}`);
console.log(`user age: ${userAge}`);

greetUser(userName);

var userName = "John Doe";
var userAge = "21";
console.log(`user name: ${userName}`);
console.log(`user age: ${userAge}`);

function greetUser(name) {
  var greet = "I hope you are having a nice day";
  console.log(`Hello, ${name}. ${greet}`);
  var currentYear = 2026;
  const yearOfBirth = currentYear - userAge;
  return `You were born in ${yearOfBirth}`;
}

var birthYear = greetUser(userName);
console.log(birthYear);
