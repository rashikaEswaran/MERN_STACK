
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../components/api";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        projectName: "",
        description: "",
        deadline: "",
        teamId: ""
    });

    // JWT Token Headers
    const getHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    // Fetch Projects
    const fetchProjects = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/api/projects/get",
                getHeaders()
            );

            setProjects(response.data.projects || []);

        } catch (error) {
            toast.error("Unable to fetch projects");
            console.log(error.response?.data || error.message);

        } finally {
            setLoading(false);
        }
    };

    // Fetch Teams
    const fetchTeams = async () => {
        try {
            const response = await API.get(
                "/api/teams/get",
                getHeaders()
            );

            setTeams(response.data.teams || []);

        } catch (error) {
            toast.error("Unable to fetch teams");
            console.log(error.response?.data || error.message);
        }
    };

    // Fetch both Projects and Teams
    useEffect(() => {
        fetchProjects();
        fetchTeams();
    }, []);

    // Handle Input Changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Reset Form
    const resetForm = () => {
        setFormData({
            projectName: "",
            description: "",
            deadline: "",
            teamId: ""
        });

        setEditingId(null);
    };

    // Create or Update Project
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {

                // Update Project
                await API.put(
                    `/api/projects/update/${encodeURIComponent(editingId)}`,
                    formData,
                    getHeaders()
                );

                toast.success("Project updated successfully");

            } else {

                // Create Project
                const projectId = `PROJ-${Date.now()}`;

                await API.post(
                    "/api/projects/create",
                    {
                        ...formData,
                        projectId
                    },
                    getHeaders()
                );

                toast.success("Project created successfully");
            }

            resetForm();
            setShowForm(false);

            await fetchProjects();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Something went wrong"
            );

            console.log(error.response?.data || error.message);
        }
    };

    // Edit Project
    const handleEdit = (project) => {
        setFormData({
            projectName: project.projectName,
            description: project.description,
            deadline: project.deadline
                ? new Date(project.deadline).toISOString().split("T")[0]
                : "",
            teamId: project.team?.teamId || ""
        });

        setEditingId(project.projectId);
        setShowForm(true);
    };

    // Delete Project
    const handleDelete = async (projectId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/api/projects/delete/${encodeURIComponent(projectId)}`,
                getHeaders()
            );

            toast.success("Project deleted successfully");

            if (editingId === projectId) {
                resetForm();
                setShowForm(false);
            }

            await fetchProjects();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to delete project"
            );

            console.log(error.response?.data || error.message);
        }
    };

    // Cancel Form
    const cancelForm = () => {
        resetForm();
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-slate-50 px-5 py-8 md:px-10">

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-violet-600">
                        Workspace / Projects
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800">
                        My Projects
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Organize your projects and keep track of your deadlines.
                    </p>
                </div>

                <button
                    onClick={() => {
                        cancelForm();
                        setShowForm(true);
                    }}
                    className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-violet-700"
                >
                    + New Project
                </button>
            </div>

            {/* Project Form */}
            {showForm && (
                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <h2 className="mb-2 text-xl font-bold text-slate-800">
                        {editingId ? "Update Project" : "Create New Project"}
                    </h2>

                    <p className="mb-6 text-sm text-slate-500">
                        Enter your project details below.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Project Name */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Project Name
                            </label>

                            <input
                                type="text"
                                name="projectName"
                                value={formData.projectName}
                                onChange={handleChange}
                                placeholder="Enter project name"
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your project..."
                                rows="4"
                                required
                                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Assign Team - NEW */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Assign Team
                            </label>

                            <select
                                name="teamId"
                                value={formData.teamId}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            >
                                <option value="">
                                    No Team Assigned
                                </option>

                                {teams.map((team) => (
                                    <option
                                        key={team.teamId}
                                        value={team.teamId}
                                    >
                                        {team.teamName}
                                    </option>
                                ))}
                            </select>

                            {teams.length === 0 && (
                                <p className="mt-2 text-sm text-amber-600">
                                    No teams available. Create a team first.
                                </p>
                            )}
                        </div>

                        {/* Deadline */}
                        <div>
                            <label className="mb-2 block font-medium text-slate-700">
                                Deadline
                            </label>

                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3">

                            <button
                                type="submit"
                                className="rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white transition hover:bg-violet-700"
                            >
                                {editingId ? "Update Project" : "Create Project"}
                            </button>

                            <button
                                type="button"
                                onClick={cancelForm}
                                className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                        </div>
                    </form>
                </div>
            )}

            {/* Projects Section */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            All Projects
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage your projects.
                        </p>
                    </div>

                    <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                        {projects.length} Projects
                    </span>

                </div>

                {/* Loading */}
                {loading ? (

                    <div className="py-12 text-center text-slate-500">
                        Loading projects...
                    </div>

                ) : projects.length === 0 ? (

                    /* Empty State */
                    <div className="rounded-xl border-2 border-dashed border-slate-200 py-16 text-center">

                        <div className="mb-4 text-5xl">📁</div>

                        <h3 className="text-lg font-semibold text-slate-700">
                            No Projects Yet
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Start by creating your first project.
                        </p>

                        <button
                            onClick={() => setShowForm(true)}
                            className="mt-5 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-700"
                        >
                            + Create Your First Project
                        </button>

                    </div>

                ) : (

                    /* Project Cards */
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {projects.map((project) => (

                            <div
                                key={project.projectId}
                                className="rounded-xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
                            >

                                <div className="mb-4 flex items-start justify-between">

                                    <div className="rounded-xl bg-violet-100 p-3 text-2xl">
                                        📂
                                    </div>

                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                        Project
                                    </span>

                                </div>

                                <h3 className="text-lg font-bold text-slate-800">
                                    {project.projectName}
                                </h3>

                                <p className="mt-2 min-h-12 text-sm text-slate-500">
                                    {project.description || "No description added."}
                                </p>

                                <div className="my-4 border-t border-slate-100 pt-4">

                                    <p className="text-xs text-slate-400">
                                        PROJECT ID
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {project.projectId}
                                    </p>

                                    {/* Assigned Team - NEW */}
                                    <p className="mt-3 text-xs text-slate-400">
                                        ASSIGNED TEAM
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-emerald-700">
                                        {project.team?.teamName || "No Team Assigned"}
                                    </p>

                                    <p className="mt-3 text-xs text-slate-400">
                                        DEADLINE
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-slate-700">
                                        {new Date(project.deadline).toLocaleDateString()}
                                    </p>

                                </div>

                                {/* Edit and Delete */}
                                <div className="flex gap-3">

                                    <button
                                        onClick={() => handleEdit(project)}
                                        className="flex-1 rounded-lg bg-violet-100 py-2 font-semibold text-violet-700 transition hover:bg-violet-200"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(project.projectId)}
                                        className="flex-1 rounded-lg bg-red-50 py-2 font-semibold text-red-600 transition hover:bg-red-100"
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

export default Projects;
