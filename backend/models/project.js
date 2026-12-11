
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({

    projectId: {
        type: String,
        unique: true,
        default: () => `PROJ-${new mongoose.Types.ObjectId()}`
    },

    projectName: {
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

    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        default: null
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
