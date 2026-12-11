
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getTasks,
    getTasksByProject,
    updateTask,
    deleteTask
} = require("../controller/taskController");

router.post("/create", authmiddleware, createTask);

router.get("/get", authmiddleware, getTasks);

router.get(
    "/project/:projectId",
    authmiddleware,
    getTasksByProject
);

router.put("/update/:taskId", authmiddleware, updateTask);

router.delete("/delete/:taskId", authmiddleware, deleteTask);

module.exports = router;
