
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    createTeam,
    getTeams,
    updateTeam,
    deleteTeam
} = require("../controller/teamController");

router.post("/create", authmiddleware, createTeam);
router.get("/get", authmiddleware, getTeams);
router.put("/update/:teamId", authmiddleware, updateTeam);
router.delete("/delete/:teamId", authmiddleware, deleteTeam);

module.exports = router;
