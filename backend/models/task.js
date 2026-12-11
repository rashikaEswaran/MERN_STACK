
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

    taskId: {
        type: String,
        required: true,
        unique: true
    },

    taskName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    deadline: {
        type: Date,
        required: true
    },

    // Connect Task with Project
    project: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    },

    // Connect Task with Team
    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    projectId: {
    type: String,
    default: null
}

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
