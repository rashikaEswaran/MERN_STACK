
const Project = require("../models/project");
const Team = require("../models/team");

// CREATE PROJECT
const createProject = async (req, res, next) => {
    try {
        const { projectName, description, deadline, team } = req.body;

        // Validate selected team
        if (team) {
            const existingTeam = await Team.findOne({
                _id: team,
                userId: req.user.id
            });

            if (!existingTeam) {
                return res.status(404).json({
                    success: false,
                    message: "Team not found"
                });
            }
        }

        const newProject = new Project({
            projectName,
            description,
            deadline,
            team: team || null,
            userId: req.user.id
        });

        await newProject.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project: newProject
        });

    } catch (error) {
        next(error);
    }
};


// GET PROJECTS
const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({
            userId: req.user.id
        }).populate("team", "teamName teamId");

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            projects
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE PROJECT
const updateProject = async (req, res, next) => {
    try {
        const { projectName, description, deadline, team } = req.body;

        const updateData = {};

        if (projectName !== undefined)
            updateData.projectName = projectName;

        if (description !== undefined)
            updateData.description = description;

        if (deadline !== undefined)
            updateData.deadline = deadline;

        if (team !== undefined) {

            if (team !== null) {
                const existingTeam = await Team.findOne({
                    _id: team,
                    userId: req.user.id
                });

                if (!existingTeam) {
                    return res.status(404).json({
                        success: false,
                        message: "Team not found"
                    });
                }
            }

            updateData.team = team;
        }

        const project = await Project.findOneAndUpdate(
            {
                projectId: req.params.projectId,
                userId: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate("team", "teamName teamId");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        next(error);
    }
};


// DELETE PROJECT
const deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findOneAndDelete({
            projectId: req.params.projectId,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createProject,
    getProjects,
    updateProject,
    deleteProject
};
