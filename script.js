let tasks = [];
let filter = 'all';

// Load from localStorage
if (localStorage.getItem('tasks')) {
  tasks = JSON.parse(localStorage.getItem('tasks'));
  renderTasks();
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add task
function addTask() {
  const input = document.getElementById('task-input');
  const text = input.value.trim();
  if (!text) return alert("Enter task!");

  tasks.push({ text, completed: false });
  input.value = '';
  saveTasks();
  renderTasks();
}

// Render tasks
function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  let filtered = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    const li = document.createElement('li');
    li.draggable = true;
    li.textContent = task.text;

    if (task.completed) li.classList.add('completed');

    // Toggle complete
    li.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    // Delete button
    const del = document.createElement('span');
    del.textContent = "✖";
    del.className = "delete-btn";
    del.onclick = (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    li.appendChild(del);

    // Drag events
    li.addEventListener('dragstart', () => {
      li.classList.add('dragging');
    });

    li.addEventListener('dragend', () => {
      li.classList.remove('dragging');
    });

    list.appendChild(li);
  });
}

// Drag & Drop reorder
const list = document.getElementById('task-list');

list.addEventListener('dragover', (e) => {
  e.preventDefault();
  const dragging = document.querySelector('.dragging');
  const afterElement = getDragAfterElement(list, e.clientY);

  if (afterElement == null) {
    list.appendChild(dragging);
  } else {
    list.insertBefore(dragging, afterElement);
  }
});

// Helper for drag position
function getDragAfterElement(container, y) {
  const elements = [...container.querySelectorAll('li:not(.dragging)')];

  return elements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Filters
function filterTasks(type) {
  filter = type;
  renderTasks();
}