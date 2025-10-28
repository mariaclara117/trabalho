// app-clean.js
document.addEventListener("DOMContentLoaded", initApp);

// Estado do aplicativo
const state = {
  tasks: [],
  nextId: 0,
  currentFilter: "all"
};

// Elementos DOM
const elements = {
  input: document.getElementById("t"),
  addButton: document.getElementById("b"),
  list: document.getElementById("list"),
  filters: document.getElementsByClassName("f")
};

// Inicialização
function initApp() {
  bindMainEvents();
  renderTasks();
}

function bindMainEvents() {
  elements.addButton.addEventListener("click", handleAddTask);
  Array.from(elements.filters).forEach(filter =>
    filter.addEventListener("click", handleFilterChange)
  );
}

// Função: adicionar tarefa
function handleAddTask() {
  const text = elements.input.value.trim();
  if (!text) {
    alert("Digite uma tarefa antes de adicionar!");
    return;
  }

  const newTask = {
    id: ++state.nextId,
    text,
    done: false
  };

  state.tasks.push(newTask);
  elements.input.value = "";
  renderTasks();
}

// Função: alterar filtro
function handleFilterChange(event) {
  state.currentFilter = event.target.getAttribute("data-f");
  renderTasks();
}

// Função: alternar status de tarefa
function toggleTaskDone(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (task) task.done = !task.done;
  renderTasks();
}

// Função: excluir tarefa
function deleteTask(taskId) {
  state.tasks = state.tasks.filter(t => t.id !== taskId);
  renderTasks();
}

// Função: renderizar lista
function renderTasks() {
  elements.list.innerHTML = "";

  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    if (task.done) li.className = "done";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTaskDone(task.id));

    const textSpan = document.createElement("span");
    textSpan.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "x";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(deleteButton);

    elements.list.appendChild(li);
  });
}

// Função auxiliar: aplicar filtro
function getFilteredTasks() {
  switch (state.currentFilter) {
    case "1":
      return state.tasks.filter(t => !t.done);
    case "2":
      return state.tasks.filter(t => t.done);
    default:
      return state.tasks;
  }
}