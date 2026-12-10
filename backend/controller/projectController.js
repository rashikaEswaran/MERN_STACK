
const Project = require("../models/project");


const createProject = async (req, res, next) => {
    try {
        const { projectId, projectName, description, deadline } = req.body;

        const newProject = new Project({
            projectId,
            projectName,
            description,
            deadline,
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

const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find({
            userId: req.user.id
        });

        res.status(200).json({
            success: true,
            message: "Projects fetched successfully",
            projects
        });

    } catch (error) {
        next(error);
    }
};

const updateProject = async (req, res, next) => {
    try {
        const { projectName, description, deadline } = req.body;

        const project = await Project.findOneAndUpdate(
            {
                projectId: req.params.projectId,
                userId: req.user.id
            },
            {
                projectName,
                description,
                deadline
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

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
