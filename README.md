# Express Middleware Assignment

A simple Express.js server demonstrating routes with **params**, **query params**, and **request body**, along with three types of middleware:

1. **Inbuilt middleware** — `express.json()` (parses incoming JSON bodies)
2. **Third-party middleware** — `morgan` (logs requests in the console)
3. **Custom middleware** — `requestLogger` (logs Request URL, Method, Time, and IP for every request)

## Setup

```bash
npm install
node server.js
```

Server runs at `http://localhost:3000`

## Routes

| Method | Route | Description | Uses |
|--------|-------|-------------|------|
| GET | `/` | Health check | - |
| GET | `/students` | Get all students, optionally filter by `?branch=` and `?year=` | Query params |
| GET | `/students/:id` | Get a single student by ID | Route params |
| POST | `/students` | Add a new student | Request body |
| PUT | `/students/:id` | Update an existing student | Route params + Request body |
| DELETE | `/students/:id` | Delete a student | Route params |

## Example Requests

```bash
# Query params
curl "http://localhost:3000/students?branch=CSE&year=3"

# Route params
curl http://localhost:3000/students/1

# Request body (POST)
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Diya","branch":"CSE","year":1}'

# Request body (PUT)
curl -X PUT http://localhost:3000/students/1 \
  -H "Content-Type: application/json" \
  -d '{"year":4}'

# DELETE
curl -X DELETE http://localhost:3000/students/1
```

## Custom Middleware Output

Every request logs the following to the console:

```
[Custom Logger] URL: /students/1 | Method: GET | Time: 2026-06-29T10:15:30.123Z | IP: ::1
```
