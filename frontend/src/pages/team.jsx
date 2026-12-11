
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../components/api";

function Team() {

    const [teams, setTeams] = useState([]);
    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        teamName: "",
        description: "",
        members: []
    });

    // JWT Headers
    const getHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    // FETCH TEAMS
    const fetchTeams = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/api/teams/get",
                getHeaders()
            );

            setTeams(response.data.teams || []);

        } catch (error) {
            toast.error("Unable to fetch teams");
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    // FETCH REGISTERED USERS
    const fetchUsers = async () => {
        try {
            const response = await API.get(
                "/api/users/getusers",
                getHeaders()
            );

            setUsers(response.data.data || []);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to fetch registered users"
            );

            console.log(error.response?.data || error.message);
        }
    };

    // LOAD DATA
    useEffect(() => {
        fetchTeams();
        fetchUsers();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // SELECT / UNSELECT MEMBERS
    const handleMemberChange = (userId) => {

        setFormData((prev) => {

            const alreadySelected = prev.members.includes(userId);

            return {
                ...prev,
                members: alreadySelected
                    ? prev.members.filter((id) => id !== userId)
                    : [...prev.members, userId]
            };
        });
    };

    // RESET FORM
    const resetForm = () => {
        setFormData({
            teamName: "",
            description: "",
            members: []
        });

        setEditingId(null);
    };

    // CREATE / UPDATE TEAM
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            if (editingId) {

                await API.put(
                    `/api/teams/update/${encodeURIComponent(editingId)}`,
                    formData,
                    getHeaders()
                );

                toast.success("Team updated successfully");

            } else {

                const teamId = `TEAM-${Date.now()}`;

                await API.post(
                    "/api/teams/create",
                    {
                        ...formData,
                        teamId
                    },
                    getHeaders()
                );

                toast.success("Team created successfully");
            }

            resetForm();
            setShowForm(false);

            await fetchTeams();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

            console.log(error.response?.data || error.message);
        }
    };

    // EDIT TEAM
    const handleEdit = (team) => {

        setFormData({
            teamName: team.teamName,
            description: team.description || "",
            members: team.members.map((member) =>
                typeof member === "string" ? member : member._id
            )
        });

        setEditingId(team.teamId);
        setShowForm(true);
    };

    // DELETE TEAM
    const handleDelete = async (teamId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this team?"
        );

        if (!confirmDelete) return;

        try {

            await API.delete(
                `/api/teams/delete/${encodeURIComponent(teamId)}`,
                getHeaders()
            );

            toast.success("Team deleted successfully");

            if (editingId === teamId) {
                resetForm();
                setShowForm(false);
            }

            await fetchTeams();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to delete team"
            );
        }
    };

    // CANCEL FORM
    const cancelForm = () => {
        resetForm();
        setShowForm(false);
    };

    return (

        <div className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">

            {/* HEADER */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-600">
                        Workspace / Teams
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800">
                        My Teams
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Create teams and manage your team members.
                    </p>
                </div>

                <button
                    onClick={() => {
                        cancelForm();
                        setShowForm(true);
                    }}
                    className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-violet-700"
                >
                    + Create Team
                </button>

            </div>


            {/* TEAM FORM */}
            {showForm && (

                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="mb-2 text-xl font-bold text-slate-800">
                        {editingId ? "Update Team" : "Create New Team"}
                    </h2>

                    <p className="mb-6 text-sm text-slate-500">
                        Enter team details and select registered members.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* TEAM NAME */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Team Name
                            </label>

                            <input
                                type="text"
                                name="teamName"
                                value={formData.teamName}
                                onChange={handleChange}
                                placeholder="Enter team name"
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
                            />
                        </div>


                        {/* DESCRIPTION */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your team..."
                                rows="3"
                                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-violet-500"
                            />
                        </div>


                        {/* TEAM MEMBERS */}
                        <div>

                            <div className="mb-3 flex items-center justify-between">
                                <label className="font-semibold text-slate-700">
                                    Select Team Members
                                </label>

                                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                                    {formData.members.length} Selected
                                </span>
                            </div>

                            {users.length === 0 ? (

                                <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                                    No registered users available.
                                </p>

                            ) : (

                                <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 md:grid-cols-2">

                                    {users.map((user) => (

                                        <label
                                            key={user._id}
                                            className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-100 p-3 transition hover:bg-violet-50"
                                        >

                                            <input
                                                type="checkbox"
                                                checked={formData.members.includes(user._id)}
                                                onChange={() => handleMemberChange(user._id)}
                                                className="h-4 w-4 accent-violet-600"
                                            />

                                            <div>
                                                <p className="font-semibold text-slate-700">
                                                    {user.name}
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    {user.email}
                                                </p>
                                            </div>

                                        </label>

                                    ))}

                                </div>

                            )}

                        </div>


                        {/* BUTTONS */}
                        <div className="flex flex-wrap gap-3">

                            <button
                                type="submit"
                                className="rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white hover:bg-violet-700"
                            >
                                {editingId ? "Update Team" : "Create Team"}
                            </button>

                            <button
                                type="button"
                                onClick={cancelForm}
                                className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-600 hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}


            {/* ALL TEAMS */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            All Teams
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage your teams.
                        </p>
                    </div>

                    <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                        {teams.length} Teams
                    </span>

                </div>


                {loading ? (

                    <div className="py-12 text-center text-slate-500">
                        Loading teams...
                    </div>

                ) : teams.length === 0 ? (

                    <div className="rounded-xl border-2 border-dashed border-slate-200 py-16 text-center">

                        <div className="mb-4 text-5xl">
                            👥
                        </div>

                        <h3 className="text-lg font-semibold text-slate-700">
                            No Teams Yet
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Create your first team to get started.
                        </p>

                        <button
                            onClick={() => setShowForm(true)}
                            className="mt-5 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
                        >
                            + Create Your First Team
                        </button>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {teams.map((team) => (

                            <div
                                key={team.teamId}
                                className="rounded-xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
                            >

                                <div className="mb-4 flex items-start justify-between">

                                    <div className="rounded-xl bg-violet-100 p-3 text-2xl">
                                        👥
                                    </div>

                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                        Team
                                    </span>

                                </div>


                                <h3 className="text-lg font-bold text-slate-800">
                                    {team.teamName}
                                </h3>

                                <p className="mt-2 min-h-10 text-sm text-slate-500">
                                    {team.description || "No description added."}
                                </p>


                                <div className="my-4 border-t border-slate-100 pt-4">

                                    <p className="text-xs text-slate-400">
                                        TEAM ID
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {team.teamId}
                                    </p>

                                    <p className="mb-2 mt-4 text-xs font-semibold text-slate-400">
                                        TEAM MEMBERS ({team.members.length})
                                    </p>

                                    <div className="space-y-2">

                                        {team.members.map((member) => (

                                            <div
                                                key={member._id || member}
                                                className="rounded-lg bg-slate-50 p-2"
                                            >
                                                <p className="text-sm font-medium text-slate-700">
                                                    {member.name || "User"}
                                                </p>

                                                <p className="text-xs text-slate-500">
                                                    {member.email || ""}
                                                </p>
                                            </div>

                                        ))}

                                        {team.members.length === 0 && (
                                            <p className="text-sm text-slate-400">
                                                No members assigned.
                                            </p>
                                        )}

                                    </div>

                                </div>


                                {/* EDIT AND DELETE */}
                                <div className="flex gap-3">

                                    <button
                                        onClick={() => handleEdit(team)}
                                        className="flex-1 rounded-lg bg-violet-100 py-2 font-semibold text-violet-700 hover:bg-violet-200"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(team.teamId)}
                                        className="flex-1 rounded-lg bg-red-50 py-2 font-semibold text-red-600 hover:bg-red-100"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );
}

export default Team;
