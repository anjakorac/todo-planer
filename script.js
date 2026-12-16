const STORAGE_KEY = "anja_todo_planer_v1";
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const prioritySelect = document.getElementById("priority-select");
const listEl = document.getElementById("todo-list");
const counterEl = document.getElementById("counter");
const clearDoneBtn = document.getElementById("clear-done-btn");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, text: "Proveriti sve linkove u projects.js", priority: "high", done: false },
  { id: 2, text: "Popuniti README.md sa imenima tima", priority: "normal", done: false },
  { id: 3, text: "Poslati kalkulator proseka na GitHub", priority: "normal", done: true }
];

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  listEl.innerHTML = "";

  const filtered = tasks.filter((t) => {
    if (currentFilter === "active") return !t.done;
    if (currentFilter === "done") return t.done;
    return true;
  });

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const left = document.createElement("div");
    left.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      render();
    });

    const span = document.createElement("span");
    span.className = `todo-text ${task.done ? "done" : ""}`;
    span.textContent = task.text;

    left.append(checkbox, span);

    if (task.priority === "high" && !task.done) {
      const badge = document.createElement("span");
      badge.className = "badge-high";
      badge.textContent = "Hitno";
      left.appendChild(badge);
    }

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "del-btn";
    delBtn.title = "Obriši";
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      render();
    });

    li.append(left, delBtn);
    listEl.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.done).length;
  counterEl.textContent = `${remaining} ${remaining === 1 ? "preostala" : "preostalo"}`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.unshift({
    id: Date.now(),
    text,
    priority: prioritySelect.value,
    done: false
  });

  input.value = "";
  prioritySelect.value = "normal";
  input.focus();
  saveTasks();
  render();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  render();
});

render();