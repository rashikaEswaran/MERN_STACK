
const express = require("express");
const router = express.Router();

const { createProject,getProjects, updateProject,deleteProject} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/create", authmiddleware, createProject);
router.get("/get", authmiddleware, getProjects);
router.put("/update/:projectId", authmiddleware, updateProject);
router.delete("/delete/:projectId", authmiddleware, deleteProject);

module.exports = router;
