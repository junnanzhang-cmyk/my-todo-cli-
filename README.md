# my-todo-cli

A minimal command-line todo tool written in Node.js. No dependencies — just Node.js.

Tasks are persisted in a `todos.json` file in the project directory.

## Installation

```bash
git clone <repo>
cd my-todo-cli
npm install -g .   # installs the `todo` command globally
```

Or run without installing:

```bash
node todo.js <command>
```

## Usage

| Command | Description |
|---|---|
| `todo add "Buy milk"` | Add a new task |
| `todo list` | List all tasks |
| `todo done <id>` | Mark a task as complete |
| `todo delete <id>` | Delete a task |
| `todo help` | Show usage |

## Example session

```
$ todo add "Buy groceries"
Added [1] Buy groceries

$ todo add "Write report"
Added [2] Write report

$ todo list
[ ] 1. Buy groceries
[ ] 2. Write report

$ todo done 1
Done [1] Buy groceries

$ todo list
[x] 1. Buy groceries
[ ] 2. Write report

$ todo delete 2
Deleted [2] Write report
```

## Data storage

Tasks are stored in `todos.json` alongside the script. You can commit this file to track tasks in git, or add it to `.gitignore` to keep it local.
