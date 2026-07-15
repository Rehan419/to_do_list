// ==========================
// Professional Todo App
// First Half - script.js
// ==========================

// --------------------------
// Select Elements
// --------------------------

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const emptyState = document.getElementById("emptyState");
const filterButtons = document.querySelectorAll(".filter-btn");

const clearCompleted = document.getElementById("clearCompleted");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");
const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");

const toast = document.getElementById("toast");

// --------------------------
// Variables
// --------------------------

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

let editingId = null;

// --------------------------
// Save Tasks
// --------------------------

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// --------------------------
// Toast
// --------------------------

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// --------------------------
// Update Counters
// --------------------------

function updateCounters(){

    totalTasks.innerText = tasks.length;

    const active = tasks.filter(
        task => !task.completed
    ).length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    activeTasks.innerText = active;

    completedTasks.innerText = completed;

}

// --------------------------
// Render Tasks
// --------------------------

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = [...tasks];

    // Filter

    if(currentFilter === "active"){

        filteredTasks = filteredTasks.filter(
            task => !task.completed
        );

    }

    if(currentFilter === "completed"){

        filteredTasks = filteredTasks.filter(
            task => task.completed
        );

    }

    // Search

    const keyword = searchInput.value
        .toLowerCase()
        .trim();

    if(keyword){

        filteredTasks = filteredTasks.filter(task=>

            task.text
            .toLowerCase()
            .includes(keyword)

        );

    }

    // Empty State

    if(filteredTasks.length === 0){

        emptyState.style.display = "block";

    }

    else{

        emptyState.style.display = "none";

    }

    // Create Task Cards

    filteredTasks.forEach(task=>{

        const li = document.createElement("li");

        li.className = task.completed
            ? "task completed"
            : "task";

        li.innerHTML = `

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleComplete(${task.id})"
            >

            <span class="task-text">

                ${task.text}

            </span>

        </div>

        <div class="actions">

            <button
                class="edit-btn"
                onclick="openEdit(${task.id})"
            >

                <i class="fa-solid fa-pen"></i>

            </button>

            <button
                class="delete-btn"
                onclick="deleteTask(${task.id})"
            >

                <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(li);

    });

    updateCounters();

    saveTasks();

}

// --------------------------
// Add Task
// --------------------------

function addTask(){

    const text = taskInput.value.trim();

    if(text===""){

        alert("Please enter a task.");

        return;

    }

    tasks.unshift({

        id: Date.now(),

        text,

        completed:false

    });

    taskInput.value="";

    renderTasks();

    showToast("Task Added Successfully");

}

// --------------------------
// Events
// --------------------------

addBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    function(e){

        if(e.key==="Enter"){

            addTask();

        }

    }
);

searchInput.addEventListener(
    "input",
    renderTasks
);

filterButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterButtons.forEach(button=>

            button.classList.remove("active")

        );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

// Initial Load
renderTasks();

// ==========================
// Second Half - script.js
// ==========================

// --------------------------
// Toggle Complete
// --------------------------

function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });

    renderTasks();

    showToast("Task Updated");

}

// --------------------------
// Delete Task
// --------------------------

function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {

        return;

    }

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

    showToast("Task Deleted");

}

// --------------------------
// Open Edit Modal
// --------------------------

function openEdit(id) {

    editingId = id;

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    editInput.value = task.text;

    editModal.classList.add("show");

    editInput.focus();

}

// --------------------------
// Save Edited Task
// --------------------------

saveEdit.addEventListener("click", () => {

    const updatedText = editInput.value.trim();

    if (updatedText === "") {

        alert("Task cannot be empty.");

        return;

    }

    tasks = tasks.map(task => {

        if (task.id === editingId) {

            task.text = updatedText;

        }

        return task;

    });

    editModal.classList.remove("show");

    editingId = null;

    renderTasks();

    showToast("Task Updated");

});

// --------------------------
// Cancel Edit
// --------------------------

cancelEdit.addEventListener("click", () => {

    editModal.classList.remove("show");

});

// --------------------------
// Close Modal Outside
// --------------------------

window.addEventListener("click", function (e) {

    if (e.target === editModal) {

        editModal.classList.remove("show");

    }

});

// --------------------------
// Clear Completed
// --------------------------

clearCompleted.addEventListener("click", () => {

    const completed = tasks.filter(task => task.completed);

    if (completed.length === 0) {

        alert("No completed tasks found.");

        return;

    }

    if (!confirm("Delete all completed tasks?")) {

        return;

    }

    tasks = tasks.filter(task => !task.completed);

    renderTasks();

    showToast("Completed Tasks Removed");

});

// --------------------------
// ESC Key Close Modal
// --------------------------

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        editModal.classList.remove("show");

    }

});

// --------------------------
// Auto Focus Input
// --------------------------

window.onload = function () {

    taskInput.focus();

};

// --------------------------
// Initial Save
// --------------------------

saveTasks();