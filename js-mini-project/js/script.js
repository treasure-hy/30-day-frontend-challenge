const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const errorMessage = document.getElementById("error-message");
// arrays to store all tasks
let tasks = [];
// function to count remaining  tasks
function countRemainingTasks(taskArray) {
  let remaining = 0;
  for (let i = 0; i < taskArray.length; i++) {
    if (!taskArray[i].completed) {
      remaining++;
    }
  }
  return remaining;
}
// function to update task counter
function updateTaskCount() {
  const remaining = countRemainingTasks(tasks);
  taskCount.textContent = `Tasks remaining: ${remaining}`;
}
// function to create task
function createTaskElement(task) {
  const li = document.createElement("li");

  const taskText = document.createElement("span");
  taskText.textContent = task.name;

  // mark task as completed wen clicked
  taskText.addEventListener("click", function () {
    task.completed = !task.completed;

    displayTasks();
  });

  if (task.completed) {
    taskText.classList.add("completed");
  }

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("delete-btn");

  // delete task wen button is clicked
  deleteButton.addEventListener("click", function () {
    tasks = tasks.filter(function (item) {
      return item !== task;
    });
    displayTasks();
  });

  li.appendChild(taskText);
  li.appendChild(deleteButton);

  return li;
}
function displayTasks() {
  taskList.textContent = "";

  for (let i = 0; i < tasks.length; i++) {
    const taskElement = createTaskElement(tasks[i]);

    taskList.appendChild(taskElement);
  }
  updateTaskCount();
}
// Event listener for addin task
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskName = taskInput.value.trim();
  // to check empty input
  if (taskName === "") {
    errorMessage.textContent = "Please enter a task!";
    return;
  }
  // create a new task object
  const newTask = {
    name: taskName,
    completed: false,
  };
  tasks.push(newTask);

  // Clear the input and error Message
  taskInput.value = "";
  errorMessage.textContent = "";
  displayTasks();
});

displayTasks();
