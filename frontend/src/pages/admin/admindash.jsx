
import { useEffect, useState } from "react";
import API from "../../components/api";
import { useNavigate } from "react-router-dom";

function Admindash() {

    const navigate = useNavigate();
    const [userdata, setUserdata] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");
                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }
            } catch (error) {
                console.log("STATUS:", error.response?.status);
                console.log("BACKEND MESSAGE:", error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 lg:p-10">

            {/* Header */}
            <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">

                <div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Admin Dashboard
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Manage your platform from one place
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                        AD
                    </div>
                    <div>
                        <p className="font-semibold text-slate-800">
                            Administrator
                        </p>
                        <p className="text-sm text-slate-500">
                            Admin Account
                        </p>
                    </div>
                </div>

            </header>

            {/* Welcome */}
            <section className="mb-8">
                <h2 className="text-2xl font-semibold text-slate-800">
                    Welcome Back, Admin!
                </h2>
                <p className="text-slate-500 mt-2">
                    Here's what's happening with your platform today.
                </p>
            </section>

            {/* Dashboard Cards */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

                {/* Users */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                        <p className="text-slate-500 font-medium">
                            Total Users
                        </p>
                        <span className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m8-8a4 4 0 11-8 0 4 4 0 018 0zm4 4a3 3 0 10-6 0m-2 0a3 3 0 11-6 0" />
                            </svg>
                        </span>
                    </div>

                    <h2 className="text-4xl font-bold text-slate-800 mt-5">
                        {userdata.length}
                    </h2>

                    <p className="text-sm text-slate-400 mt-2">
                        Registered users
                    </p>
                </div>

                {/* Tasks */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                        <p className="text-slate-500 font-medium">
                            Tasks
                        </p>
                        <span className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5h6m-6 4h6m-6 4h6m-6 4h6M5 5h.01M5 9h.01M5 13h.01M5 17h.01" />
                            </svg>
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800 mt-5">
                        Manage Tasks
                    </h2>

                    <p className="text-sm text-slate-400 mt-2">
                        View and manage all tasks
                    </p>

                    <button
                        onClick={() => navigate("/tasks")}
                        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
                    >
                        View Tasks →
                    </button>
                </div>

                {/* Projects */}
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                        <p className="text-slate-500 font-medium">
                            Projects
                        </p>
                        <span className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7a2 2 0 012-2h5l2 2h7a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
                            </svg>
                        </span>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-800 mt-5">
                        Manage Projects
                    </h2>

                    <p className="text-sm text-slate-400 mt-2">
                        View and manage all projects
                    </p>

                    <button
                        onClick={() => navigate("/projects")}
                        className="mt-5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
                    >
                        View Projects →
                    </button>
                </div>

            </section>

            {/* User Table */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 border-b border-slate-100">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            User Management
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            View all registered users
                        </p>
                    </div>

                    <span className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-semibold w-fit">
                        {userdata.length} Users
                    </span>

                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">

                        <thead className="bg-slate-50 text-slate-500 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-semibold">S.No</th>
                                <th className="px-6 py-4 font-semibold">User ID</th>
                                <th className="px-6 py-4 font-semibold">Name</th>
                                <th className="px-6 py-4 font-semibold">Email</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {userdata.map((user, index) => (
                                <tr key={user._id} className="hover:bg-slate-50 transition">

                                    <td className="px-6 py-4 text-slate-500">
                                        {index + 1}
                                    </td>

                                    <td className="px-6 py-4 text-slate-500 text-sm">
                                        {user._id}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800">
                                        {user.name}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600">
                                        {user.email}
                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>
                </div>

                {userdata.length === 0 && (
                    <p className="text-center text-slate-400 py-8">
                        No users found
                    </p>
                )}

            </section>

        </div>
    );
}

export default Admindash;
