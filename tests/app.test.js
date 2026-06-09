const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  test('GET /health returns status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Todo CRUD', () => {
  test('GET /todos returns empty array initially', async () => {
    const res = await request(app).get('/todos');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /todos creates a new todo', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: 'Buy groceries' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Buy groceries');
    expect(res.body.done).toBe(false);
    expect(res.body.id).toBeDefined();
  });

  test('POST /todos returns 400 if title is missing', async () => {
    const res = await request(app).post('/todos').send({});
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Title is required');
  });

  test('GET /todos/:id returns the todo', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Read a book' });
    const res = await request(app).get(`/todos/${created.body.id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Read a book');
  });

  test('GET /todos/:id returns 404 for unknown id', async () => {
    const res = await request(app).get('/todos/99999');
    expect(res.statusCode).toBe(404);
  });

  test('PUT /todos/:id updates a todo', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Go for a walk' });
    const res = await request(app)
      .put(`/todos/${created.body.id}`)
      .send({ done: true });
    expect(res.statusCode).toBe(200);
    expect(res.body.done).toBe(true);
  });

  test('DELETE /todos/:id removes a todo', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Write tests' });
    const del = await request(app).delete(`/todos/${created.body.id}`);
    expect(del.statusCode).toBe(204);
    const get = await request(app).get(`/todos/${created.body.id}`);
    expect(get.statusCode).toBe(404);
  });
});
