# Todo App: Version 1 Design

## Goal
A simple todo app, built to learn full-stack TypeScript in a monorepo.

## Scope
**In version 1:** add, list, complete and delete todos.

**Not yet:** editing titles, login, mobile app, sharing, due dates.

## Architecture

```text
React web  --HTTP/JSON-->  Express API  -->  storage
(apps/web)                 (apps/server)
```

Storage starts as an in-memory array (data is lost on restart), then moves to MongoDB.

## Data model

```ts
type Todo = {
  id: string;
  title: string;      // 1-200 characters after trimming spaces
  done: boolean;      // false when created
  createdAt: string;  // ISO 8601 date and time
};
```

## API

| Method | Path         | Request body          | Success              | Errors   |
|--------|--------------|-----------------------|----------------------|----------|
| GET    | `/health`    | none                  | `200` "OK"           |          |
| GET    | `/todos`     | none                  | `200` list of todos  |          |
| POST   | `/todos`     | `{ "title": string }` | `201` the new todo   | `400`    |
| PATCH  | `/todos/:id` | `{ "done": boolean }` | `200` the todo       | `400`, `404` |
| DELETE | `/todos/:id` | none                  | `204` no body        | `404`    |

## Errors return JSON:

```json
{ "error": "Title is required" }
```
### Success responses

```json
{
  "todo": {
    "id": "1",
    "title": "Buy milk",
    "done": false,
    "createdAt": "2026-12-25T01:21:00.000Z"
  }
}
```

A list (`GET /todos`) returns `{ "todos": [ ... ] }`, with each item shaped like the todo above.

## Folder structure

```text
apps/
  server/src/
    app.ts          # creates the Express app
    server.ts       # starts listening
    routes/         # added in step 4
    controllers/    # added in step 4
  web/              # added in step 6
packages/
  shared/           # used once web and server need the same code
docs/
  design.md
```

## Build order
One branch and pull request per step.

- [ ] 1. `GET /todos`
- [ ] 2. `POST /todos` with validation
- [ ] 3. `PATCH` and `DELETE`
- [ ] 4. Split into routes and controllers
- [ ] 5. MongoDB (add a service layer when rules grow)
- [ ] 6. React web app, with shared types in `packages/shared`

## Done means
- It works when tested locally
- `npm run build -w apps/server` passes (for server changes)
- No secrets or `.env` files are committed