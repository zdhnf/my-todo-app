// Load tasks from Local Storage on startup
document.addEventListener('DOMContentLoaded', getTasks);

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value === "") return; // Don't add empty tasks

    createTaskElement(input.value);
    saveLocalTask(input.value);
    input.value = ""; // Clear input
}

function createTaskElement(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span onclick="this.parentElement.classList.toggle('completed')">${text}</span>
        <button onclick="this.parentElement.remove()">X</button>
    `;
    document.getElementById('taskList').appendChild(li);
}

// Simple Local Storage (Save)
function saveLocalTask(task) {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Simple Local Storage (Load)
function getTasks() {
    let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
    tasks.forEach(task => createTaskElement(task));
}