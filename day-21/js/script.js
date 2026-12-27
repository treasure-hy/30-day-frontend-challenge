let x = 10;

console.log(x + 5);
console.log(x - 5);
console.log(x * 5);
console.log(x / 5);
console.log(x % 5);

x += 5;
console.log(x);

x++;
console.log(x);

// comparison
console.log(10 > 5);
console.log(10 < 5);
console.log(10 >= 5);
console.log(10 <= 5);
console.log(10 === 5);
console.log(10 !== 5);

// voting checker
const age = Number(prompt("Enter your age"));
if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}

// grade program
const score = 72;
if (score >= 70) {
  console.log("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else if (score >= 45) {
  console.log("Grade D");
} else {
  console.log("Grade F");
}
// Logical operators
const username = "treasure";
const password = "12345";
if (username === "treasure" && password === "12345") {
  console.log("Login successful");
} else {
  console.log("Incorrect username or password.");
}

// or
const day = "Saturday";
if (day === "Saturday" || day === "Sunday") {
  console.log("It's the weekend");
} else {
  console.log("It's the weekday.");
}
// not
let isRaining = false;
console.log(!isRaining);
