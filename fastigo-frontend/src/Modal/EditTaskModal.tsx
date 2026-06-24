import { useEffect, useState } from "react";
import axios from "axios";

type Task = {
    _id: string;
    title: string;
    description: string;
    summary?: string;
    dueDate?: string;
};

type Props = {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
};

const EditTaskModal = ({ task, isOpen, onClose, onSuccess }: Props) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [summary, setSummary] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (task) {
            setTitle(task.title || "");
            setDescription(task.description || "");
            setSummary(task.summary || "");
            setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
        }
    }, [task]);

    if (!isOpen || !task) return null;

    const updateTask = async () => {
        try {
            setLoading(true);

            await axios.patch(
                `${import.meta.env.VITE_API_URL}/task/${task._id}`,
                {
                    title,
                    description,
                    summary,
                    dueDate,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            onSuccess();
            onClose();
        } catch (err: any) {
            alert(err?.response?.data?.message || "Task update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-lg font-bold text-blue-700 mb-4">
                    Edit Task
                </h2>

                <label className="text-sm text-gray-600">Task Name</label>
                <input
                    className="w-full mt-1 mb-3 rounded-lg border border-blue-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label className="text-sm text-gray-600">Description</label>
                <textarea
                    className="w-full mt-1 mb-3 rounded-lg border border-blue-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <label className="text-sm text-gray-600">Summary</label>
                <textarea
                    className="w-full mt-1 mb-3 rounded-lg border border-blue-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows={4}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                />

                <label className="text-sm text-gray-600">Due Date</label>
                <input
                    type="date"
                    className="w-full mt-1 mb-4 rounded-lg border border-blue-200 p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <div className="flex flex-col sm:flex-row gap-2 justify-end">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg border hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={updateTask}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        {loading ? "Updating..." : "Update Task"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditTaskModal;