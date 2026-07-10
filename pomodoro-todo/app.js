const DURATIONS = {
  focus: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

const clockEl = document.getElementById('clock');
const startPauseBtn = document.getElementById('startPauseBtn');
const resetBtn = document.getElementById('resetBtn');
const sessionCountEl = document.getElementById('sessionCount');
const modeBtns = document.querySelectorAll('.mode-btn');

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.6);
  } catch (e) {}
}

const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const emptyHint = document.getElementById('emptyHint');

let mode = 'focus';
let secondsLeft = DURATIONS[mode];
let timerId = null;
let isRunning = false;

const todayKey = () => new Date().toISOString().slice(0, 10);

function loadSessionCount() {
  const stored = JSON.parse(localStorage.getItem('pomodoroSessions') || '{}');
  return stored[todayKey()] || 0;
}

function saveSessionCount(count) {
  const stored = JSON.parse(localStorage.getItem('pomodoroSessions') || '{}');
  stored[todayKey()] = count;
  localStorage.setItem('pomodoroSessions', JSON.stringify(stored));
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = Math.floor(totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function renderClock() {
  clockEl.textContent = formatTime(secondsLeft);
  document.title = isRunning ? `${formatTime(secondsLeft)} · Pomodoro` : 'Pomodoro + Todo Kilat';
}

function tick() {
  secondsLeft--;
  if (secondsLeft < 0) {
    completeSession();
    return;
  }
  renderClock();
}

function completeSession() {
  clearInterval(timerId);
  isRunning = false;
  startPauseBtn.textContent = 'Mulai';
  playBeep();

  if (mode === 'focus') {
    const newCount = loadSessionCount() + 1;
    saveSessionCount(newCount);
    sessionCountEl.textContent = newCount;
  }

  secondsLeft = DURATIONS[mode];
  renderClock();
}

function startPause() {
  if (isRunning) {
    clearInterval(timerId);
    isRunning = false;
    startPauseBtn.textContent = 'Mulai';
  } else {
    isRunning = true;
    startPauseBtn.textContent = 'Jeda';
    timerId = setInterval(tick, 1000);
  }
}

function resetTimer() {
  clearInterval(timerId);
  isRunning = false;
  startPauseBtn.textContent = 'Mulai';
  secondsLeft = DURATIONS[mode];
  renderClock();
}

function switchMode(newMode) {
  mode = newMode;
  modeBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.mode === newMode));
  resetTimer();
}

startPauseBtn.addEventListener('click', startPause);
resetBtn.addEventListener('click', resetTimer);
modeBtns.forEach(btn => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

sessionCountEl.textContent = loadSessionCount();
renderClock();

function loadTodos() {
  return JSON.parse(localStorage.getItem('todos') || '[]');
}

function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
  const todos = loadTodos();
  todoList.innerHTML = '';
  emptyHint.classList.toggle('hidden', todos.length > 0);

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.done;
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.append(checkbox, span, deleteBtn);
    todoList.appendChild(li);
  });
}

function addTodo(text) {
  const todos = loadTodos();
  todos.push({ id: Date.now(), text, done: false });
  saveTodos(todos);
  renderTodos();
}

function toggleTodo(id) {
  const todos = loadTodos().map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveTodos(todos);
  renderTodos();
}

function deleteTodo(id) {
  const todos = loadTodos().filter(t => t.id !== id);
  saveTodos(todos);
  renderTodos();
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = '';
  todoInput.focus();
});

renderTodos();
