
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [editingTaskId, setEditingTaskId] = useState(null);

    const [formData, setFormData] = useState({
        taskName: "",
        description: "",
        deadline: "",
        projectId: ""
    });

    const getHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    // FETCH TASKS
    const fetchTasks = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                "/api/tasks/get",
                getHeaders()
            );

            setTasks(response.data.tasks || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    // FETCH PROJECTS
    const fetchProjects = async () => {
        try {
            const response = await API.get(
                "/api/projects/get",
                getHeaders()
            );

            setProjects(response.data.projects || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to fetch projects"
            );
        }
    };

    useEffect(() => {
        fetchTasks();
        fetchProjects();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // RESET FORM
    const resetForm = () => {
        setFormData({
            taskName: "",
            description: "",
            deadline: "",
            projectId: ""
        });

        setEditingTaskId(null);
    };

    // CREATE / UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.projectId) {
            toast.error("Please select a project");
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                taskName: formData.taskName,
                description: formData.description,
                deadline: formData.deadline,
                projectId: formData.projectId
            };

            if (editingTaskId) {
                await API.put(
                    `/api/tasks/update/${encodeURIComponent(editingTaskId)}`,
                    payload,
                    getHeaders()
                );

                toast.success("Task updated successfully");
            } else {
                await API.post(
                    "/api/tasks/create",
                    {
                        ...payload,
                        taskId: `TASK-${Date.now()}`
                    },
                    getHeaders()
                );

                toast.success("Task created successfully");
            }

            resetForm();
            await fetchTasks();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to save task"
            );
        } finally {
            setSubmitting(false);
        }
    };

    // EDIT TASK
    const handleEdit = (task) => {
        setFormData({
            taskName: task.taskName,
            description: task.description,
            deadline: task.deadline
                ? new Date(task.deadline).toISOString().slice(0, 10)
                : "",
            projectId: task.project?.projectId || ""
        });

        setEditingTaskId(task.taskId);

        document.getElementById("task-form")?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    };

    // DELETE TASK
    const handleDelete = async (taskId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(
                `/api/tasks/delete/${encodeURIComponent(taskId)}`,
                getHeaders()
            );

            toast.success("Task deleted successfully");

            if (editingTaskId === taskId) {
                resetForm();
            }

            await fetchTasks();

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Unable to delete task"
            );
        }
    };

    const cancelForm = () => {
        resetForm();
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-10">

            <div className="mx-auto max-w-6xl">

                {/* HEADER */}
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-500">
                        Workspace / Tasks
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800">
                        My Tasks
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage tasks under your projects and assigned teams.
                    </p>
                </div>

                {/* TASK FORM */}
                <section
                    id="task-form"
                    className="mb-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7"
                >
                    <h2 className="mb-2 text-xl font-bold text-slate-800">
                        {editingTaskId ? "Update Task" : "Create New Task"}
                    </h2>

                    <p className="mb-6 text-sm text-slate-500">
                        Enter task details and select the project.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* TASK NAME */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Task Name
                            </label>

                            <input
                                type="text"
                                name="taskName"
                                value={formData.taskName}
                                onChange={handleChange}
                                placeholder="Enter task name"
                                required
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* DESCRIPTION */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter task description"
                                rows="3"
                                required
                                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* SELECT PROJECT */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Select Project
                            </label>

                            <select
                                name="projectId"
                                value={formData.projectId}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            >
                                <option value="">
                                    -- Select Project --
                                </option>

                                {projects.map((project) => (
                                    <option
                                        key={project.projectId}
                                        value={project.projectId}
                                    >
                                        {project.projectName}
                                    </option>
                                ))}
                            </select>

                            {projects.length === 0 && (
                                <p className="mt-2 text-sm text-amber-600">
                                    No projects available. Create a project first.
                                </p>
                            )}

                            {formData.projectId && (
                                <p className="mt-2 text-sm text-violet-600">
                                    Assigned Team: {
                                        projects.find(
                                            p => p.projectId === formData.projectId
                                        )?.team?.teamName || "No Team Assigned"
                                    }
                                </p>
                            )}
                        </div>

                        {/* DEADLINE */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Deadline
                            </label>

                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                required
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>

                        {/* BUTTONS */}
                        <div className="flex flex-wrap gap-3">

                            <button
                                type="submit"
                                disabled={submitting || projects.length === 0}
                                className="rounded-xl bg-violet-600 px-7 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting
                                    ? "Please wait..."
                                    : editingTaskId
                                    ? "Update Task"
                                    : "Create Task"}
                            </button>

                            {editingTaskId && (
                                <button
                                    type="button"
                                    onClick={cancelForm}
                                    className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-600 hover:bg-slate-100"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>
                    </form>
                </section>

                {/* TASK LIST */}
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">

                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                All Tasks
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                View tasks, projects and assigned teams.
                            </p>
                        </div>

                        <span className="rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                            {tasks.length} Tasks
                        </span>

                    </div>

                    {loading ? (

                        <p className="py-8 text-center text-slate-500">
                            Loading tasks...
                        </p>

                    ) : tasks.length === 0 ? (

                        <div className="rounded-xl border-2 border-dashed border-slate-200 py-16 text-center">
                            <div className="mb-4 text-5xl">📋</div>

                            <h3 className="text-lg font-semibold text-slate-700">
                                No Tasks Yet
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                Create your first task and assign it to a project.
                            </p>
                        </div>

                    ) : (

                        <div className="flex flex-col gap-4">

                            {tasks.map((task) => (

                                <div
                                    key={task._id}
                                    className="rounded-xl border border-slate-200 p-5 transition hover:border-violet-300 hover:shadow-sm"
                                >

                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                        <div className="min-w-0 flex-1">

                                            <div className="mb-3 flex flex-wrap items-center gap-2">

                                                <span className="rounded-md bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                                                    {task.taskId}
                                                </span>

                                                <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                                    {task.project?.projectName || "No Project"}
                                                </span>

                                                <span className="rounded-md bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                                    {task.team?.teamName || "No Team Assigned"}
                                                </span>

                                            </div>

                                            <h3 className="text-lg font-bold text-slate-800">
                                                {task.taskName}
                                            </h3>

                                            <p className="mt-2 break-words text-sm leading-6 text-slate-500">
                                                {task.description}
                                            </p>

                                            <p className="mt-3 text-xs font-medium text-slate-500">
                                                Deadline: {
                                                    task.deadline
                                                        ? new Date(task.deadline).toLocaleDateString()
                                                        : "Not specified"
                                                }
                                            </p>

                                        </div>

                                        {/* ACTION BUTTONS */}
                                        <div className="flex shrink-0 gap-2">

                                            <button
                                                type="button"
                                                onClick={() => handleEdit(task)}
                                                className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(task.taskId)}
                                                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>
                    )}

                </section>

            </div>
        </div>
    );
}

export default Tasks;
