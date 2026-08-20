const express = require("express");

const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Anand", department: "HR", salary: 25000 },
    { id: 2, name: "Kiran", department: "IT", salary: 30000 }
];

// GET all employees
app.get("/employees", (req, resp) => {
    resp.json(employees);
});

// GET employee by ID
app.get("/employees/:id", (req, resp) => {
    let eid = req.params.id;

    const e = employees.find((e) => {
        return e.id == eid;
    });

    if (e) {
        resp.json(e);
    } else {
        resp.status(404).json({
            "message": "Employee record not found"
        });
    }
});

// POST - create new employee
app.post("/employees", (req, resp) => {

    // Fetch user typed data
    let id = req.body.id;
    let name = req.body.name;
    let department = req.body.department;
    let salary = req.body.salary;

    // Create object
    let e = {
        id: id,
        name: name,
        department: department,
        salary: salary
    };

    employees.push(e);

    resp.status(201).json({
        "message": "New employee created",
        "employee": e
    });
});

// PUT - update employee
app.put("/employees/:id", (req, resp) => {

    // Take user ID
    let eid = req.params.id;

    // Check index
    let index = employees.findIndex((e) => e.id == eid);

    if (index !== -1) {

        let name = req.body.name;
        let department = req.body.department;
        let salary = req.body.salary;

        let e = {
            id: Number(eid),
            name: name,
            department: department,
            salary: salary
        };

        // Actually update the employee
        employees[index] = e;

        resp.status(200).json({
            "message": "Employee record updated",
            "employee": e
        });

    } else {
        resp.status(404).json({
            "message": "Employee record not found"
        });
    }
});

// DELETE - delete employee
app.delete("/employees/:id", (req, resp) => {

    // Take user ID
    let eid = req.params.id;

    // Find employee
    let e = employees.find((e) => e.id == eid);

    if (e) {

        // Remove employee
        employees = employees.filter((e) => e.id != eid);

        resp.status(200).json({
            "message": "Employee record deleted"
        });

    } else {
        resp.status(404).json({
            "message": "Employee record not found"
        });
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server started on port 3000");
});