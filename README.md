# mini-node-api

A simple Todo REST API built with Node.js + Express, with a full GitHub Actions CI/CD pipeline.

## Quick Start

```bash
npm install
npm start          # runs on http://localhost:3000
```

## API Endpoints

| Method | URL           | Description        |
|--------|---------------|--------------------|
| GET    | /health       | Health check       |
| GET    | /todos        | List all todos     |
| GET    | /todos/:id    | Get one todo       |
| POST   | /todos        | Create a todo      |
| PUT    | /todos/:id    | Update a todo      |
| DELETE | /todos/:id    | Delete a todo      |

## Scripts

| Command        | What it does                              |
|----------------|-------------------------------------------|
| `npm start`    | Start the server                          |
| `npm run dev`  | Start with auto-reload (nodemon)          |
| `npm test`     | Run all tests + coverage report           |
| `npm run lint` | Check code style with ESLint              |

## CI/CD Pipeline

See `.github/workflows/ci-cd.yml`. Runs automatically on push/PR to `main`.
