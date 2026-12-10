
import { useState, useEffect } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);

    const [taskName, setTaskName] = useState("");
    const [description, setDescription] = useState("");
    const [deadline, setDeadline] = useState("");

    const [editingTaskId, setEditingTaskId] = useState(null);

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const getHeaders = () => ({
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    });

    const fetchTasks = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await API.get(
                "/api/tasks/get",
                getHeaders()
            );

            setTasks(response.data.tasks || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Clear the form
    const resetForm = () => {
        setTaskName("");
        setDescription("");
        setDeadline("");
        setEditingTaskId(null);
    };

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSubmitting(true);
        setError("");
        setSuccess("");

        try {
            if (editingTaskId) {
                await API.put(
                    `/api/tasks/update/${encodeURIComponent(editingTaskId)}`,
                    {
                        taskName,
                        description,
                        deadline
                    },
                    getHeaders()
                );

                setSuccess("Task updated successfully!");
            } else {
                const taskId = `TASK${Date.now()}`;

                await API.post(
                    "/api/tasks/create",
                    {
                        taskId,
                        taskName,
                        description,
                        deadline
                    },
                    getHeaders()
                );

                setSuccess("Task added successfully!");
            }

            resetForm();
            await fetchTasks();

        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save task"
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Load task details into the form for editing
    const handleEdit = (task) => {
        setEditingTaskId(task.taskId);
        setTaskName(task.taskName);
        setDescription(task.description);
        setDeadline(new Date(task.deadline).toISOString().slice(0, 10));

        setError("");
        setSuccess("");

        document.getElementById("task-form")?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    };

    // Delete task
    const handleDelete = async (taskId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await API.delete(
                `/api/tasks/delete/${encodeURIComponent(taskId)}`,
                getHeaders()
            );

            setSuccess("Task deleted successfully!");

            if (editingTaskId === taskId) {
                resetForm();
            }

            await fetchTasks();

        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to delete task"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-10">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-violet-500">
                        Workspace / Tasks
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800">
                        My Tasks
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your tasks and stay organized.
                    </p>
                </div>

                {/* Add / Edit Task Form */}
                <section
                    id="task-form"
                    className="mb-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7"
                >
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-slate-800">
                            {editingTaskId ? "Edit Task" : "Add New Task"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Enter your task details below.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-3">

                            {/* Task Name */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Task Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter task name"
                                    value={taskName}
                                    onChange={(e) => setTaskName(e.target.value)}
                                    required
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                />
                            </div>

                            {/* Deadline */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Deadline
                                </label>

                                <input
                                    type="date"
                                    value={deadline}
                                    onChange={(e) => setDeadline(e.target.value)}
                                    required
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Description
                                </label>

                                <textarea
                                    placeholder="Enter task description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                    rows="1"
                                    className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                                />
                            </div>
                        </div>

                        {/* Form Buttons */}
                        <div className="mt-6 flex flex-wrap gap-3">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitting
                                    ? "Please wait..."
                                    : editingTaskId
                                    ? "Update Task"
                                    : "Add Task"}
                            </button>

                            {editingTaskId && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    {success && (
                        <p className="mt-4 text-sm font-medium text-green-600">
                            {success}
                        </p>
                    )}

                    {error && (
                        <p className="mt-4 text-sm font-medium text-red-600">
                            {error}
                        </p>
                    )}
                </section>

                {/* Task List */}
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-slate-800">
                            My Tasks
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            View and manage your tasks.
                        </p>
                    </div>

                    {loading ? (
                        <p className="py-8 text-center text-sm text-slate-500">
                            Loading tasks...
                        </p>
                    ) : tasks.length === 0 ? (
                        <p className="py-8 text-center text-sm text-slate-500">
                            No tasks added yet.
                        </p>
                    ) : (
                        // Vertical task cards: one task per row
                        <div className="flex flex-col gap-4">
                            {tasks.map((task) => (
                                <div
                                    key={task._id}
                                    className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-300 hover:shadow-sm"
                                >
                                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                        {/* Task Details */}
                                        <div className="min-w-0 flex-1">
                                            <div className="mb-3 flex flex-wrap items-center gap-3">
                                                <span className="rounded-md bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-600">
                                                    {task.taskId}
                                                </span>

                                                <span className="text-xs text-slate-500">
                                                    Deadline:{" "}
                                                    {new Date(task.deadline).toLocaleDateString()}
                                                </span>
                                            </div>

                                            <h3 className="text-lg font-bold text-slate-800">
                                                {task.taskName}
                                            </h3>

                                            <p className="mt-2 break-words text-sm leading-6 text-slate-500">
                                                {task.description}
                                            </p>
                                        </div>

                                        {/* Edit and Delete */}
                                        <div className="flex shrink-0 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(task)}
                                                className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(task.taskId)}
                                                className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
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
