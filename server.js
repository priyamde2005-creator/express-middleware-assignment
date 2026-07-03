const express = require("express");
const morgan = require("morgan");

const app = express();
const PORT = 3000;

// built in middleware for parsing json body
app.use(express.json());

// third party middleware - logs requests
app.use(morgan("dev"));

// custom middleware - logs url, method, time, ip
function logger(req, res, next) {
  console.log(
    `${req.method} ${req.originalUrl} - ${new Date().toLocaleString()} - IP: ${req.ip}`
  );
  next();
}
app.use(logger);

let students = [
  { id: 1, name: "Priyam", branch: "CSE", year: 3 },
  { id: 2, name: "Ananya", branch: "ECE", year: 2 },
  { id: 3, name: "Rohan", branch: "ME", year: 4 },
];

app.get("/", (req, res) => {
  res.send("server running");
});

// route params
app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id == req.params.id);
  if (!student) return res.status(404).json({ msg: "not found" });
  res.json(student);
});

// query params
app.get("/students", (req, res) => {
  let result = students;
  if (req.query.branch) {
    result = result.filter(
      (s) => s.branch.toLowerCase() === req.query.branch.toLowerCase()
    );
  }
  if (req.query.year) {
    result = result.filter((s) => s.year == req.query.year);
  }
  res.json(result);
});

// request body
app.post("/students", (req, res) => {
  const { name, branch, year } = req.body;
  if (!name || !branch || !year) {
    return res.status(400).json({ msg: "missing fields" });
  }
  const newStudent = { id: students.length + 1, name, branch, year };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id == req.params.id);
  if (!student) return res.status(404).json({ msg: "not found" });

  const { name, branch, year } = req.body;
  if (name) student.name = name;
  if (branch) student.branch = branch;
  if (year) student.year = year;

  res.json(student);
});

app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id == req.params.id);
  if (index === -1) return res.status(404).json({ msg: "not found" });

  const deleted = students.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
