const Task = require("../models/task");

const createTask = async (req, res,next) => {
    try {
        const { taskId, taskName, description, deadline } = req.body;

        const newTask = new Task({
            taskId,
            taskName,
            description,
            deadline,
            userId: req.user.id
        });

        await newTask.save();

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {
        next(error);
    }
};

const getTasks = async (req, res) => {
    try {


        const tasks = await Task.find({
        userId: req.user.id });

        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });

    } catch (error) {
        next(error);
    }
};



const updateTask = async (req, res, next) => {
    try {
        const { taskName, description, deadline } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                taskId: req.params.taskId,
                userId: req.user.id
            },
            {
                taskName,
                description,
                deadline
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findOneAndDelete({
            taskId: req.params.taskId,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {createTask,getTasks,deleteTask,updateTask};

