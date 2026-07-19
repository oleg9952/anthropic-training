# Implementation Task: NestJS User Sandbox Server

## Context

A bare-bones NestJS project has already been initialized. Your job is to
build out a simple sandbox API server used for local experimentation and,
later, MCP integration. This is a learning/testing server — keep everything
minimal and avoid any unnecessary complexity, validation, or abstraction
beyond what's specified below.

## Project Structure

Inside `src/`, create two modules:

1. **`database` module** — handles all file I/O for the JSON-based storage.
2. **`users` module** — exposes the user-related REST endpoints and business
   logic.

The `users` module depends on the `database` module for persistence.

## Database Module

- Responsible for reading and writing a local JSON file that acts as the
  data store.
- Store the file at `src/database/users.json`.
- The file should contain a JSON array of user objects.
- Provide a service with methods to:
  - Read all records from the file.
  - Write/overwrite the full array back to the file.
- No need to handle concurrent writes, race conditions, or file locking —
  this server is used by a single client at a time (Postman or an AI
  agent), never concurrently.
- No schema validation needed at this layer; keep it a thin file read/write
  wrapper.

## User Model

Each user object should include:

- `id` (unique identifier)
- `name`
- `age` (number)

Add any other basic fields you think are reasonable for a minimal user
record (e.g. `email`), but don't over-engineer it.

Seed the JSON file with a couple of default sample users at startup/creation
time, so the server has data to query immediately.

## Users Module — Endpoints

Expose the following REST endpoints via a controller, with corresponding
methods in the service:

1. **Create user** — `POST` — adds a new user to the JSON store.
2. **Delete user** — `DELETE` — removes a user by id.
3. **Update user** — `PATCH` (or `PUT`) — updates an existing user's fields
   by id.
4. **Get all users** — `GET` — returns the full list of users.
5. **Get users by age filter** — `GET` — returns users filtered by age,
   supporting queries like "older than X" and "younger than X" (e.g. via
   query params such as `minAge` / `maxAge`).

No input validation is required (no DTO validation pipes, no guards) —
keep the endpoints simple and permissive.

## Types / Models

Define a `User` interface or type (e.g. `id`, `name`, `age`, `email`) and use
it consistently across the service, controller, and database layer.

## CLI / Generation Instructions

Use the already-installed NestJS CLI to generate the modules, controllers,
and services. Skip test file generation entirely — no `.spec.ts` files
should be created for any of these.

Example generation commands (adjust names to match the structure above):

```
nest generate module database --spec false
nest generate service database --spec false

nest generate module users --spec false
nest generate controller users --spec false
nest generate service users --spec false
```

After generation, implement the logic described above inside the generated
files.

## Explicitly Out of Scope

- No purchases/orders module.
- No product catalog or e-commerce functionality.
- No authentication, guards, or validation pipes.
- No test files of any kind.
- No concurrency handling for file access.
- No database beyond the local JSON file.
