# MCP Test Server

A minimal NestJS sandbox API for local experimentation and MCP integration
learning. User records are persisted to a flat JSON file — no real database,
no auth, no validation.

## Setup

```bash
npm install
```

## Run

```bash
npm run start:dev
```

The server listens on `http://localhost:3000`. On first run it seeds
`src/database/users.json` with two sample users.

## Endpoints

- `GET /users` — list all users
- `GET /users?minAge=X&maxAge=Y` — filter users by age range
- `POST /users` — create a user (`{ "name", "age", "email" }`)
- `PATCH /users/:id` — update a user's fields
- `DELETE /users/:id` — remove a user
