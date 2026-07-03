# Express Middleware Assignment

Simple express server with routes for params, query params and req body.
Also has 3 types of middleware - inbuilt (express.json), third party (morgan) and a custom one that logs the request url, method, time and ip.

## how to run

```
npm install
node server.js
```

runs on localhost:3000

## routes

- GET / - just a health check
- GET /students - get all students, can filter with ?branch= and ?year=
- GET /students/:id - get one student by id
- POST /students - add student, needs name/branch/year in body
- PUT /students/:id - update student
- DELETE /students/:id - delete student

## testing

used curl / postman to test, e.g.

```
curl http://localhost:3000/students/1
curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d "{\"name\":\"Diya\",\"branch\":\"CSE\",\"year\":1}"
```
