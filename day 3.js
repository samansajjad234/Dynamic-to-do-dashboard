// ===============================
// Elements
// ===============================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");

// ===============================
// Update Dashboard
// ===============================

function updateCounter(){

const total = taskList.children.length;

const completed =
document.querySelectorAll(".completed").length;

totalTask.innerHTML = total;

completedTask.innerHTML = completed;

}

// ===============================
// Add Task
// ===============================

function addTask(){

const text = taskInput.value.trim();

if(text === ""){

alert("Please enter a task.");

return;

}

const li = document.createElement("li");

li.innerHTML = `

<span class="task-text">

${text}

</span>

<button class="deleteBtn">

Delete

</button>

`;

taskList.appendChild(li);

taskInput.value="";

updateCounter();

}

// ===============================
// Button Click
// ===============================

addBtn.addEventListener("click",addTask);

// ===============================
// Enter Key
// ===============================

taskInput.addEventListener("keypress",function(e){

if(e.key==="Enter"){

addTask();

}

});

// ===============================
// Event Delegation
// ===============================

taskList.addEventListener("click",function(e){

// Delete Task

if(e.target.classList.contains("deleteBtn")){

e.target.parentElement.remove();

updateCounter();

}

// Complete Task

if(e.target.classList.contains("task-text")){

e.target.parentElement.classList.toggle("completed");

updateCounter();

}

});

// ===============================
// Sample Tasks
// ===============================

const sampleTasks=[

"Complete HTML Assignment",

"Practice JavaScript",

"Learn Event Delegation",

"Build Dashboard"

];

sampleTasks.forEach(task=>{

const li=document.createElement("li");

li.innerHTML=`

<span class="task-text">

${task}

</span>

<button class="deleteBtn">

Delete

</button>

`;

taskList.appendChild(li);

});

updateCounter();