//retrieve todo from local or storage or initialize an empty array
let todo  = JSON.parse(localStorage.getItem("todo")) ||[]; 
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const addButton = document.querySelector(".button");
const deleteButton = document.getElementById("deleteButton");

//Initialize todo list by making the program listen to the pages
document.addEventListener("DOMContentLoaded" , function () {
    addButton.addEventListener("click", addTask);
    todoInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addTask();
        }
    });
    deleteButton.addEventListener("click", deleteAllTasks);
    displayTasks();
});

function addTask() {
    //addTask logic goes here
    const newTask = todoInput.value.trim();
    if (newTask !== "") {
        todo.push({ text: newTask, disabled: false});
        saveToLocalStorage();
        todoInput.value = "";
        displayTasks();
    }
}

function displayTasks() {
    todoList.innerHTML = "";
    todo.forEach((item, index) => {
        const taskDiv = document.createElement("div");
        taskDiv.className = "todo-item";
        taskDiv.setAttribute("draggable", "true");
        taskDiv.setAttribute("data-index", index); // Keep track of position

        taskDiv.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${item.disabled ? "checked" : ""}>
            <p id="todo-${index}" class="${item.disabled ? "disabled" : ""}" onclick="editTask(${index})">${item.text}</p>
        `;

        // Checkbox handler
        taskDiv.querySelector(".todo-checkbox").addEventListener("change", () =>
            toggleTask(index)
        );

        // 🔄 Drag and drop handlers
        taskDiv.addEventListener("dragstart", handleDragStart);
        taskDiv.addEventListener("dragover", handleDragOver);
        taskDiv.addEventListener("drop", handleDrop);
        taskDiv.addEventListener("dragend", handleDragEnd);

        todoList.appendChild(taskDiv);
    });

    todoCount.textContent = todo.length;
}
function editTask (index) {
    const todoItem = document.getElementById(`todo-${index}`);
    const existingText = todo[index].text;
    const inputElement = document.createElement("input");

    inputElement.addEventListener("blur", function () {const updateText = inputElement.value.trim();
        if (updateText) {
            todo[index].text = updateText;
            saveToLocalStorage();
        }
        displayTasks();
    });
}
function toggleTask (index) {
    todo[index].disabled = !todo[index].disabled;
    saveToLocalStorage();
    displayTasks();

}
function saveToLocalStorage() {
    //logic goes here
    localStorage.setItem("todo", JSON.stringify(todo));

}
function deleteAllTasks() {
   todo = [];
   saveToLocalStorage();
   displayTasks();
}

let draggedIndex = null;
let scrollInterval = null;

function handleDragStart(e) {
    draggedIndex = +this.getAttribute("data-index");
    this.classList.add("dragging");

    scrollInterval = setInterval(() => autoScroll(todoList, lastMouseY), 50);
}

function handleDragOver(e) {
    e.preventDefault(); // Required to allow dropping
    this.classList.add("drag-over");
}

function handleDrop(e) {
    e.preventDefault();
    this.classList.remove("drag-over");
    const droppedIndex = +this.getAttribute("data-index");

    if (draggedIndex !== null && draggedIndex !== droppedIndex) {
        const movedItem = todo.splice(draggedIndex, 1)[0];
        todo.splice(droppedIndex, 0, movedItem);

        saveToLocalStorage();
        displayTasks();
    }
    draggedIndex = null;
    clearInterval(scrollInterval);
}

function handleDragEnd(e) {
    this.classList.remove("dragging");
    document.querySelectorAll('.todo-item').forEach(item => item.classList.remove("drag-over"));
    clearInterval(scrollInterval);
}

function autoScroll(container, mouseY) {
    const SCROLL_ZONE = 30;
    const SCROLL_SPEED = 10;
    const rect = container.getBoundingClientRect();
    

    if (mouseY - rect.top < SCROLL_ZONE) {
        //to scroll up
        container.scrollTop -= SCROLL_SPEED;
    }
    else if (rect.bottom - mouseY < SCROLL_ZONE) {
        container.scrollTop += SCROLL_SPEED;
    }

}

let lastMouseY = 0;
document.addEventListener("dragover", function(e) {
    lastMouseY = e.clientY;
})

document.body.classList.toggle("dark-mode");



