const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const filter = document.getElementById("filter");
const deleteAll = document.getElementById("deleteAll");
const counter = document.getElementById("counter");

let todos = [];

addBtn.addEventListener("click", addTodo);
filter.addEventListener("change", renderTodo);
deleteAll.addEventListener("click", () => {
  todos = [];
  renderTodo();
});

function addTodo() {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Isi task dan tanggal. Jangan males.");
    return;
  }

  todos.push({ task, date, completed: false });
  taskInput.value = "";
  dateInput.value = "";

  renderTodo();
}

function renderTodo() {
  todoList.innerHTML = "";

  let filteredTodos = todos;
  if (filter.value === "active")
    filteredTodos = todos.filter(t => !t.completed);
  if (filter.value === "completed")
    filteredTodos = todos.filter(t => t.completed);

  counter.textContent = `${todos.length} task(s)`;

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `<li class="empty">No to-do available</li>`;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.completed) li.classList.add("completed");

    const info = document.createElement("div");
    info.className = "task-info";
    info.innerHTML = `<strong>${todo.task}</strong><small>${todo.date}</small>`;
    info.onclick = () => {
      todo.completed = !todo.completed;
      renderTodo();
    };

    const del = document.createElement("button");
    del.textContent = "✕";
    del.onclick = () => {
      todos.splice(index, 1);
      renderTodo();
    };

    li.append(info, del);
    todoList.appendChild(li);
  });
}