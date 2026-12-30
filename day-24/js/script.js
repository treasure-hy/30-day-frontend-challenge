const heading = document.querySelector("h1");

heading.textContent = "Hello from JavaScript!";

heading.style.color = "teal";

heading.classList.add("highlight");

heading.classList.toggle("highlight");
const image = document.querySelector("img");

image.src =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHUaj596TqAU6mgSBaYmmhSlcR8qUqk-oXc3_8e1jioaa1KBoBxqG-PpID&s=10";
image.setAttribute("alt", "A new beautiful picture");

const list = document.querySelector("ul");

const item = document.createElement("li");

item.textContent = "I created this with JavaScript!";

list.append(item);
const secondItem = document.createElement("li");

secondItem.textContent = "I am learning DOM manipulation!";

list.append(secondItem);
const paragraph = document.querySelector("p");

const button = document.querySelector("button");

paragraph.textContent = "JavaScript can change my paragraph too!";

button.textContent = "DOM Manipulation";
document.body.style.backgroundColor = "lightblue";

heading.textContent = "Today is a Beautiful Day!";
