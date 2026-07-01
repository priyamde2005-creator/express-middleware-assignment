const express = require("express");
const morgan = require("morgan"); // third-party middleware

const app = express();
const PORT = 3000;

// ---------------------- 1. INBUILT MIDDLEWARE ----------------------
// express.json() is a built-in middleware that parses incoming
// JSON request bodies and makes them available on req.body
app.use(express.json());

// ---------------------- 2. THIRD-PARTY MIDDLEWARE ----------------------
// morgan logs every request in a concise, colored format to the console
app.use(morgan("dev"));

// ---------------------- 3. CUSTOM MIDDLEWARE ----------------------
// Logs: Request URL, Method, Time, and IP of the user for every request
function requestLogger(req, res, next) {
  const log = {
    url: req.originalUrl,
    method: req.method,
    time: new Date().toISOString(),
    ip: req.ip || req.socket.remoteAddress,
  };
  console.log(
    `[Custom Logger] URL: ${log.url} | Method: ${log.method} | Time: ${log.time} | IP: ${log.ip}`
  );
  next(); // pass control to the next middleware/route
}
app.use(requestLogger);

// ---------------------- IN-MEMORY DATA ----------------------
let students = [
  { id: 1, name: "Priyam", branch: "CSE", year: 3 },
  { id: 2, name: "Ananya", branch: "ECE", year: 2 },
  { id: 3, name: "Rohan", branch: "ME", year: 4 },
];

// ---------------------- ROUTES ----------------------

// Home route
app.get("/", (req, res) => {
  res.send("Express Middleware Assignment - Server is running!");
});

// ---- ROUTE PARAMS ----
// GET /students/:id  -> fetch a single student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }
  res.json(student);
});

// ---- QUERY PARAMS ----
// GET /students?branch=CSE&year=3  -> filter students using query params
app.get("/students", (req, res) => {
  let result = students;
  const { branch, year } = req.query;

  if (branch) {
    result = result.filter(
      (s) => s.branch.toLowerCase() === branch.toLowerCase()
    );
  }
  if (year) {
    result = result.filter((s) => s.year === parseInt(year));
  }

  res.json({ count: result.length, students: result });
});

// ---- REQUEST BODY ----
// POST /students -> create a new student using JSON body
app.post("/students", (req, res) => {
  const { name, branch, year } = req.body;

  if (!name || !branch || !year) {
    return res
      .status(400)
      .json({ message: "name, branch and year are required in the body" });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    branch,
    year,
  };

  students.push(newStudent);
  res.status(201).json({ message: "Student added", student: newStudent });
});

// ---- ROUTE PARAMS + REQUEST BODY ----
// PUT /students/:id -> update an existing student
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }

  const { name, branch, year } = req.body;
  if (name) student.name = name;
  if (branch) student.branch = branch;
  if (year) student.year = year;

  res.json({ message: "Student updated", student });
});

// ---- ROUTE PARAMS ----
// DELETE /students/:id -> remove a student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Student with id ${id} not found` });
  }

  const deleted = students.splice(index, 1);
  res.json({ message: "Student deleted", student: deleted[0] });
});

// ---------------------- 404 HANDLER ----------------------
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ---------------------- START SERVER ----------------------
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
