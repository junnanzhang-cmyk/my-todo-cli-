# my-todo-cli

A zero-dependency Node.js CLI for managing tasks stored in a local JSON file.

## Project structure

```
todo.js       — single-file CLI entry point (all logic lives here)
todos.json    — auto-created on first use; stores tasks and the nextId counter
package.json  — defines the `todo` bin alias
```

## Data format (`todos.json`)

```json
{
  "nextId": 4,
  "tasks": [
    { "id": 1, "text": "Buy milk", "done": false, "createdAt": "2026-01-01T10:00:00.000Z" }
  ]
}
```

- `id` values are never reused (monotonically incrementing via `nextId`).
- Completed tasks are kept in the list with `done: true`; they are not removed.

## Running

```bash
node todo.js list
node todo.js add "some task"
node todo.js done 1
node todo.js delete 2
```

Or after `npm link` / `npm install -g .`:

```bash
todo list
```

## No external dependencies

All logic uses Node.js built-ins (`fs`, `path`). Do not add npm dependencies unless strictly necessary.
