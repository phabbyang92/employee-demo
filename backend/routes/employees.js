const express = require("express");
const Employee = require("../models/Employee");

const router = express.Router();

/**
 * GET /api/employees
 * 查询所有员工
 */
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch employees", error });
  }
});

/**
 * GET /api/employees/:id
 * 查询单个员工
 */
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch employee", error });
  }
});

/**
 * POST /api/employees
 * 新增员工
 */
router.post("/", async (req, res) => {
  try {
    const { name, email, position, department, salary } = req.body;

    const newEmployee = new Employee({
      name,
      email,
      position,
      department,
      salary,
    });

    const savedEmployee = await newEmployee.save();

    res.status(201).json(savedEmployee);
  } catch (error) {
    res.status(400).json({ message: "Failed to create employee", error });
  }
});

/**
 * PUT /api/employees/:id
 * 修改员工
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(updatedEmployee);
  } catch (error) {
    res.status(400).json({ message: "Failed to update employee", error });
  }
});

/**
 * DELETE /api/employees/:id
 * 删除员工
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);

    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete employee", error });
  }
});

module.exports = router;
