const express = require('express');

const app = express();
app.use(express.json());

// In-memory store — resets on server restart
let todos = [];
let nextId = 1;

// GET /todos — list all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// GET /todos/:id — get a single todo
app.get('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// POST /todos — create a todo
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  const todo = { id: nextId++, title: title.trim(), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// PUT /todos/:id — update a todo
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  if (req.body.title !== undefined) todo.title = req.body.title.trim();
  if (req.body.done !== undefined) todo.done = req.body.done;
  res.json(todo);
});

// DELETE /todos/:id — delete a todo
app.delete('/todos/:id', (req, res) => {
  const index = todos.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });
  todos.splice(index, 1);
  res.status(204).send();
});

// Health check endpoint — used by CI/CD to verify the app is running
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Only start listening when this file is run directly (not during tests)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
