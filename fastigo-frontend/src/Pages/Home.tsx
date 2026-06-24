import { useEffect, useState } from "react";
import axios from "axios";
import CreateProjectModal from "../Modal/CreateProjectModal";
import CreateTaskModal from "../Modal/CreateTaskModal";
import ProjectBox from "../Components/Projects";
import TaskViewModal from "../Modal/Task.modal";
import EditTaskModal from "../Modal/EditTaskModal";
import DeleteTaskModal from "../Modal/DeleteTaskModal";
import Navbar from "../Components/Navbar";

enum TaskStatus {
    TODO = "TODO",
    IN_PROGRESS = "IN_PROGRESS",
    DONE = "DONE",
}

type Project = {
    _id: string;
    name: string;
    description?: string;
};

type Task = {
    _id: string;
    title: string;
    description: string;
    summary?: string;
    status: TaskStatus;
    projectId: string;
    dueDate?: string;
    createdAt?: string;
    updatedAt?: string;
};

const Home = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loadingProjects, setLoadingProjects] = useState(false);
    const [loadingTasks, setLoadingTasks] = useState(false);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [editTask, setEditTask] = useState<Task | null>(null);
    const [deleteTaskData, setDeleteTaskData] = useState<Task | null>(null);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [dueStart, setDueStart] = useState("");
    const [dueEnd, setDueEnd] = useState("");

    const token = localStorage.getItem("token");


    const updateTaskStatus = async (
        taskId: string,
        status: string
    ) => {
        try {
            await axios.patch(
                `${import.meta.env.VITE_API_URL}/task/${taskId}/status`,
                {
                    status,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            fetchTasks();
        } catch (err: any) {
            alert(
                err?.response?.data?.message ||
                "Failed to update status"
            );
        }
    };

    const fetchProjects = async () => {
        try {
            setLoadingProjects(true);
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/project/fetch-all`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setProjects(res.data.data || res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoadingProjects(false);
        }
    };

    const fetchTasks = async () => {
        try {
            setLoadingTasks(true);
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/task/fetch-all`, {
                headers: { Authorization: `Bearer ${token}` },
                params: {
                    page: 1,
                    limit: 50,
                    search: search || undefined,
                    status: status || undefined,
                    dueStart: dueStart || undefined,
                    dueEnd: dueEnd || undefined,
                },
            });
            setTasks(res.data.data || []);
        } catch (err) {
            console.log(err);
        } finally {
            setLoadingTasks(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    useEffect(() => {
        fetchTasks();
    }, [search, status, dueStart, dueEnd]);


    const getProjectName = (projectId: string) =>
        projects.find((p) => p._id === projectId)?.name || "Unknown";

    return (
        <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
            <Navbar />
            {/* HEADER */}
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow mb-4 sm:mb-6 border">
                <h1 className="text-xl sm:text-2xl font-bold text-blue-700">
                    AI Task Manager
                </h1>

                <p className="text-sm sm:text-base text-gray-500 mt-1">
                    Manage projects and tasks efficiently
                </p>

                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-4">
                    <button
                        onClick={() => setIsProjectModalOpen(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                        + Create Project
                    </button>
                    <button
                        onClick={() => setIsTaskModalOpen(true)}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                        + Create Task
                    </button>
                </div>
            </div>



            <ProjectBox
                projects={projects}
                loadingProjects={loadingProjects}
                onProjectUpdated={() => {
                    fetchProjects();
                    fetchTasks();
                }}
            />

            {/* FILTERS */}
            <div className="bg-white p-3 sm:p-4 rounded-xl shadow border mb-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">

                    <input
                        className="p-2 border rounded-lg text-sm"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        className="p-2 border rounded-lg text-sm"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="TODO">TODO</option>
                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                        <option value="DONE">DONE</option>
                    </select>

                    <input
                        type="date"
                        className="p-2 border rounded-lg text-sm"
                        value={dueStart}
                        onChange={(e) => setDueStart(e.target.value)}
                    />

                    <input
                        type="date"
                        className="p-2 border rounded-lg text-sm"
                        value={dueEnd}
                        onChange={(e) => setDueEnd(e.target.value)}
                    />
                </div>

                <div className="text-right mt-2">
                    <button
                        className="text-blue-600 text-xs sm:text-sm"
                        onClick={() => {
                            setSearch("");
                            setStatus("");
                            setDueStart("");
                            setDueEnd("");
                        }}
                    >
                        Reset Filters
                    </button>
                </div>
            </div>

            {/* TASK TABLE (mobile scroll enabled) */}
            <div className="bg-white rounded-xl shadow border overflow-x-auto">

                {loadingTasks && (
                    <p className="p-4 text-gray-500">Loading tasks...</p>
                )}

                <table className="w-full min-w-[700px] text-sm">

                    <thead className="bg-blue-50 text-left">
                        <tr>
                            <th className="p-3">Task</th>
                            <th className="p-3">Description</th>
                            <th className="p-3">Project</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((t) => (
                            <tr key={t._id} className="border-t">

                                <td className="p-3 font-medium">
                                    {t.title}
                                </td>

                                <td className="p-3 text-gray-600">
                                    {t.description}
                                </td>

                                <td className="p-3 text-blue-600">
                                    {getProjectName(t.projectId)}
                                </td>

                                <td>
                                    <select
                                        value={t.status}
                                        onChange={(e) =>
                                            updateTaskStatus(t._id, e.target.value)
                                        }
                                        className={`px-2 py-1 rounded text-sm font-medium
      ${t.status === "DONE"
                                                ? "bg-green-100 text-green-700"
                                                : t.status === "IN_PROGRESS"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-gray-100 text-gray-700"
                                            }
    `}
                                    >
                                        <option value="TODO">TODO</option>
                                        <option value="IN_PROGRESS">IN PROGRESS</option>
                                        <option value="DONE">DONE</option>
                                    </select>
                                </td>

                                <td className="p-3 flex flex-col sm:flex-row gap-2">

                                    <button
                                        onClick={() => setEditTask(t)}
                                        className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => setDeleteTaskData(t)}
                                        className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded"
                                    >
                                        Delete
                                    </button>

                                    <button
                                        onClick={() => setSelectedTask(t)}
                                        className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded"
                                    >
                                        View
                                    </button>

                                </td>



                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>

            <CreateProjectModal
                isOpen={isProjectModalOpen}
                onClose={() => setIsProjectModalOpen(false)}
                onSuccess={fetchProjects}
            />

            <CreateTaskModal
                isOpen={isTaskModalOpen}
                onClose={() => setIsTaskModalOpen(false)}
                onSuccess={fetchTasks}
            />

            <TaskViewModal
                task={selectedTask}
                projectName={
                    selectedTask
                        ? getProjectName(selectedTask.projectId)
                        : ""
                }
                onClose={() => setSelectedTask(null)}
                onEdit={(task) => setEditTask(task)}
                onDelete={(task) => setDeleteTaskData(task)}
            />

            <EditTaskModal
                task={editTask}
                isOpen={!!editTask}
                onClose={() => setEditTask(null)}
                onSuccess={fetchTasks}
            />

            <DeleteTaskModal
                task={deleteTaskData}
                isOpen={!!deleteTaskData}
                onClose={() => setDeleteTaskData(null)}
                onSuccess={() => {
                    fetchTasks();
                    setDeleteTaskData(null);
                    setSelectedTask(null);
                }}
            />
        </div>
    );
};

export default Home;