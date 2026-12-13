const STORAGE_KEY = "taskflow.tasks.v1";
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const sortSelect = document.getElementById("sortSelect");
let activeFilter = "all";
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(t => t && typeof t.id === "string" && typeof t.title === "string") : [];
  } catch { return []; }
}
function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch { alert("Your browser could not save tasks. Check available storage."); }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date(value));
}
function visibleTasks() {
  let result = tasks.filter(task => activeFilter === "all" || (activeFilter === "active" ? !task.completed : task.completed));
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  if (sortSelect.value === "oldest") result.sort((a,b) => a.createdAt - b.createdAt);
  else if (sortSelect.value === "priority") result.sort((a,b) => priorityOrder[a.priority] - priorityOrder[b.priority] || b.createdAt - a.createdAt);
  else result.sort((a,b) => b.createdAt - a.createdAt);
  return result;
}
function render() {
  const completed = tasks.filter(t => t.completed).length;
  document.getElementById("totalCount").textContent = tasks.length;
  document.getElementById("completedCount").textContent = completed;
  document.getElementById("remainingCount").textContent = tasks.length - completed;
  document.getElementById("taskCountLabel").textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  document.getElementById("footerSummary").textContent = tasks.length === 0 ? "You're all caught up." : `${tasks.length - completed} task${tasks.length - completed === 1 ? "" : "s"} left to complete`;
  const shown = visibleTasks();
  taskList.innerHTML = shown.map(task => `
    <li class="task-item ${task.completed ? "is-complete" : ""}" data-id="${escapeHtml(task.id)}">
      <input class="task-check" type="checkbox" aria-label="Mark ${escapeHtml(task.title)} as ${task.completed ? "not completed" : "completed"}" ${task.completed ? "checked" : ""}>
      <div class="task-content">
        <div class="task-title">${escapeHtml(task.title)}</div>
        <div class="task-meta"><span class="priority ${task.priority}">${task.priority}</span><span class="task-date">Added ${formatDate(task.createdAt)}</span></div>
      </div>
      <button class="delete-button" type="button" aria-label="Delete ${escapeHtml(task.title)}" title="Delete task">×</button>
    </li>`).join("");
  emptyState.hidden = shown.length !== 0;
  document.querySelectorAll(".filter-button").forEach(button => button.classList.toggle("active", button.dataset.filter === activeFilter));
}
taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) { taskInput.focus(); return; }
  tasks.push({ id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`), title, priority: priorityInput.value, completed: false, createdAt: Date.now() });
  saveTasks(); render(); taskForm.reset(); taskInput.focus();
});
taskList.addEventListener("change", event => {
  if (!event.target.matches(".task-check")) return;
  const item = event.target.closest(".task-item");
  const task = tasks.find(t => t.id === item.dataset.id);
  if (task) { task.completed = event.target.checked; saveTasks(); render(); }
});
taskList.addEventListener("click", event => {
  const button = event.target.closest(".delete-button");
  if (!button) return;
  const item = button.closest(".task-item");
  tasks = tasks.filter(t => t.id !== item.dataset.id);
  saveTasks(); render();
});
document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter; render();
}));
sortSelect.addEventListener("change", render);
document.getElementById("clearCompleted").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.completed); saveTasks(); render();
});
const today = new Date();
document.getElementById("dayName").textContent = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(today);
document.getElementById("fullDate").textContent = new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(today);
render();
