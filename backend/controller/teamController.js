
const Team = require("../models/team");
const User = require("../models/user");

// Validate team members
const validateMembers = async (members) => {
    const uniqueMembers = [...new Set(members)];

    const users = await User.find({
        _id: { $in: uniqueMembers }
    });

    return users.length === uniqueMembers.length;
};

// CREATE TEAM
const createTeam = async (req, res, next) => {
    try {
        const { teamId, teamName, description, members = [] } = req.body;

        if (!teamId || !teamName) {
            return res.status(400).json({
                success: false,
                message: "Team ID and Team Name are required"
            });
        }

        if (!Array.isArray(members)) {
            return res.status(400).json({
                success: false,
                message: "Members must be an array"
            });
        }

        if (!(await validateMembers(members))) {
            return res.status(400).json({
                success: false,
                message: "One or more selected users do not exist"
            });
        }

        const newTeam = new Team({
            teamId,
            teamName,
            description,
            members: [...new Set(members)],
            userId: req.user.id
        });

        await newTeam.save();

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            team: newTeam
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL TEAMS
const getTeams = async (req, res, next) => {
    try {
        const teams = await Team.find({
            userId: req.user.id
        }).populate("members", "name email role");

        res.status(200).json({
            success: true,
            message: "Teams fetched successfully",
            teams
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE TEAM
const updateTeam = async (req, res, next) => {
    try {
        const { teamName, description, members } = req.body;

        const updateData = {
            teamName,
            description
        };

        if (members !== undefined) {
            if (!Array.isArray(members)) {
                return res.status(400).json({
                    success: false,
                    message: "Members must be an array"
                });
            }

            if (!(await validateMembers(members))) {
                return res.status(400).json({
                    success: false,
                    message: "One or more selected users do not exist"
                });
            }

            updateData.members = [...new Set(members)];
        }

        const team = await Team.findOneAndUpdate(
            {
                teamId: req.params.teamId,
                userId: req.user.id
            },
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).populate("members", "name email role");

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            team
        });

    } catch (error) {
        next(error);
    }
};


// DELETE TEAM
const deleteTeam = async (req, res, next) => {
    try {
        const team = await Team.findOneAndDelete({
            teamId: req.params.teamId,
            userId: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTeam,
    getTeams,
    updateTeam,
    deleteTeam
};
