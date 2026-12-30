const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Adarsh", salary: 30000 }
];

// GET - Display employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee Added");
});

// PUT - Update employee
app.put('/employees/:id', (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);
    if (emp) Object.assign(emp, req.body);
    res.send("Employee Updated");
});

// DELETE - Remove employee
app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee Deleted");
});

app.listen(3000, () => console.log("Server runninggggggg"));