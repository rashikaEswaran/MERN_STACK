
const Task = require("../models/task");
const Project = require("../models/project");

// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const {
            taskId,
            taskName,
            description,
            deadline,
            projectId
        } = req.body;

        let project = null;

        // Validate and fetch project
        if (projectId) {
            project = await Project.findOne({
                projectId,
                userId: req.user.id
            });

            if (!project) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }
        }

        // Automatically assign project's team
        const newTask = new Task({
            taskId,
            taskName,
            description,
            deadline,

            project: project ? project._id : null,
            projectId: project ? project.projectId : null,
            team: project ? project.team : null,

            userId: req.user.id
        });

        await newTask.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL TASKS
const getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        })
        .populate("project", "projectId projectName")
        .populate("team", "teamName");

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        next(error);
    }
};


// GET TASKS BY PROJECT
const getTasksByProject = async (req, res, next) => {
    try {
        const { projectId } = req.params;

        const project = await Project.findOne({
            projectId,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const tasks = await Task.find({
            projectId,
            userId: req.user.id
        })
        .populate("project", "projectId projectName")
        .populate("team", "teamName");

        res.status(200).json({
            success: true,
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const {
            taskName,
            description,
            deadline,
            projectId
        } = req.body;

        const updateData = {
            taskName,
            description,
            deadline
        };

        // Update project and team relationships
        if (projectId !== undefined) {

            if (projectId) {
                const project = await Project.findOne({
                    projectId,
                    userId: req.user.id
                });

                if (!project) {
                    return res.status(404).json({
                        success: false,
                        message: "Project not found"
                    });
                }

                updateData.project = project._id;
                updateData.projectId = project.projectId;
                updateData.team = project.team;

            } else {
                updateData.project = null;
                updateData.projectId = null;
                updateData.team = null;
            }
        }

        const task = await Task.findOneAndUpdate(
            {
                taskId: req.params.taskId,
                userId: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        )
        .populate("project", "projectId projectName")
        .populate("team", "teamName");

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({
            taskId: req.params.taskId,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTask,
    getTasks,
    getTasksByProject,
    updateTask,
    deleteTask
};
