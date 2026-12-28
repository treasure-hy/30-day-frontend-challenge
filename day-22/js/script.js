const hobbies = ["reading", "travelling", "coding", "eating", "sport"];

console.log(hobbies[0]);
console.log(hobbies.length);

hobbies.push("music");
console.log(hobbies);

hobbies.pop();
console.log(hobbies);

hobbies[1] = "swimming";
console.log(hobbies);

for (let i = 1; i <= 10; i++) {
  console.log(i);
}
for (let i = 1; i <= 12; i++) {
  console.log("7 x " + i + " = " + 7 * i);
}

for (const hobby of hobbies) {
  console.log(" I enjoy " + hobby);
}

let countdown = 5;

while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

const numbers = [10, 20, 30, 40, 50];
let total = 0;
for (const number of numbers) {
  total = total + number;
}
console.log("Total:", total);
