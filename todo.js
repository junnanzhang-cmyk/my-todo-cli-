#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { tasks: [], nextId: 1 };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function add(text) {
  const data = load();
  const task = { id: data.nextId++, text, done: false, createdAt: new Date().toISOString() };
  data.tasks.push(task);
  save(data);
  console.log(`Added [${task.id}] ${task.text}`);
}

function list() {
  const { tasks } = load();
  if (tasks.length === 0) {
    console.log('No tasks yet. Add one with: todo add "your task"');
    return;
  }
  tasks.forEach(t => {
    const status = t.done ? '[x]' : '[ ]';
    console.log(`${status} ${t.id}. ${t.text}`);
  });
}

function done(id) {
  const data = load();
  const task = data.tasks.find(t => t.id === Number(id));
  if (!task) { console.error(`Task ${id} not found`); process.exit(1); }
  if (task.done) { console.log(`Task ${id} is already done`); return; }
  task.done = true;
  save(data);
  console.log(`Done [${task.id}] ${task.text}`);
}

function remove(id) {
  const data = load();
  const index = data.tasks.findIndex(t => t.id === Number(id));
  if (index === -1) { console.error(`Task ${id} not found`); process.exit(1); }
  const [task] = data.tasks.splice(index, 1);
  save(data);
  console.log(`Deleted [${task.id}] ${task.text}`);
}

function help() {
  console.log(`
Usage: todo <command> [args]

Commands:
  add <text>    Add a new task
  list          List all tasks
  done <id>     Mark a task as complete
  delete <id>   Delete a task
  help          Show this help
`);
}

const [,, cmd, ...args] = process.argv;

switch (cmd) {
  case 'add':    add(args.join(' ')); break;
  case 'list':   list(); break;
  case 'done':   done(args[0]); break;
  case 'delete': remove(args[0]); break;
  default:       help();
}
