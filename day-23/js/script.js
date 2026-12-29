function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("Hawau");
greet("Omoniyi");

function add(a, b) {
  return a + b;
}
const result = add(10, 7);
console.log(result);

// Discount Calculator
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}
const finalPrice = calculateDiscount(5000, 10);
console.log(finalPrice);

// adult checker
function isAdult(age) {
  return age >= 18;
}
console.log(isAdult(20));
console.log(isAdult(15));

// arrow function
const addNumbers = (a, b) => a + b;
console.log(addNumbers(20, 30));

function greetFriend(name = "friend") {
  return `Hello, ${name}!`;
}
console.log(greetFriend("Hawau"));
console.log(greetFriend());

function myTest() {
  let message = "I am learning JavaScript";
  console.log(message);
}
myTest();
// console.log(message);
