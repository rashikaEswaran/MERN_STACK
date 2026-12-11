
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 p-6 md:p-10">

            {/* Header */}
            <div className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-widest text-violet-600">
                    Workspace
                </p>

                <h1 className="mt-2 text-3xl font-bold text-slate-800">
                    Welcome Back! 👋
                </h1>

                <p className="mt-2 text-slate-500">
                    Manage your tasks, projects and teams in one place.
                </p>
            </div>

            {/* Navigation Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

                {/* Tasks Card */}
                <div
                    onClick={() => navigate("/tasks")}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl"
                >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100 text-3xl">
                        📋
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        My Tasks
                    </h2>

                    <p className="mt-3 leading-6 text-slate-500">
                        Create, update and manage your daily tasks.
                        Keep track of your work and deadlines.
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                        <span className="font-semibold text-violet-600">
                            View Tasks
                        </span>
                        <span className="text-xl text-violet-600 transition group-hover:translate-x-2">
                            →
                        </span>
                    </div>
                </div>

                {/* Projects Card */}
                <div
                    onClick={() => navigate("/projects")}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
                        📁
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        My Projects
                    </h2>

                    <p className="mt-3 leading-6 text-slate-500">
                        Organize your projects, monitor progress
                        and manage important deadlines.
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                        <span className="font-semibold text-blue-600">
                            View Projects
                        </span>
                        <span className="text-xl text-blue-600 transition group-hover:translate-x-2">
                            →
                        </span>
                    </div>
                </div>

                {/* Teams Card - NEW */}
                <div
                    onClick={() => navigate("/team")}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
                >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-3xl">
                        👥
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800">
                        My Teams
                    </h2>

                    <p className="mt-3 leading-6 text-slate-500">
                        Create teams, manage members and organize
                        team responsibilities across projects.
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                        <span className="font-semibold text-emerald-600">
                            View Teams
                        </span>
                        <span className="text-xl text-emerald-600 transition group-hover:translate-x-2">
                            →
                        </span>
                    </div>
                </div>

            </div>

            {/* Quick Access */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

                <h2 className="mb-5 text-xl font-bold text-slate-800">
                    Quick Access
                </h2>

                <div className="flex flex-wrap gap-4">

                    <button
                        onClick={() => navigate("/tasks")}
                        className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
                    >
                        + New Task
                    </button>

                    <button
                        onClick={() => navigate("/projects")}
                        className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                        + New Project
                    </button>

                    <button
                        onClick={() => navigate("/team")}
                        className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
                    >
                        + Manage Teams
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;
