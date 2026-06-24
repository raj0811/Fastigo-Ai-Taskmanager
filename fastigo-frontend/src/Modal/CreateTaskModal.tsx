import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

type Project = {
    _id: string;
    name: string;
};

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
};

const CreateTaskModal = ({ isOpen, onClose, onSuccess }: Props) => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [summary, setSummary] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [projectId, setProjectId] = useState("");

    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!isOpen) return;

        const fetchProjects = async () => {
            try {
                const res = await axios.get(
                    `${import.meta.env.VITE_API_URL}/project/fetch-all`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setProjects(res.data.data || res.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchProjects();
    }, [isOpen]);

    if (!isOpen) return null;

    // ⭐ AI SUMMARY GENERATION
    const generateSummary = async () => {
        try {
            setAiLoading(true);

            const res = await axios.post(
                `${import.meta.env.VITE_API_URL}/task/generate-summary`,
                {
                    title,
                    description,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            if (res.data?.success && res.data?.summary) {
                setSummary(res.data.summary);
                toast.success("AI summary generated successfully ✨");
            }

        } catch (err: any) {
            console.log(err);

            // 🔥 extract backend message safely
            const message =
                err?.response?.data?.message ||
                "AI is currently busy. Please try again later.";

            toast.error(message);
        } finally {
            setAiLoading(false);
        }
    };

    // ⭐ CREATE TASK
    const handleSubmit = async () => {
        try {
            setLoading(true);

            await axios.post(
                `${import.meta.env.VITE_API_URL}/task/create`,
                {
                    title,
                    description,
                    summary,
                    dueDate,
                    projectId,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            // reset fields
            setTitle("");
            setDescription("");
            setSummary("");
            setDueDate("");
            setProjectId("");

            onSuccess();
            onClose();
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">

                <h2 className="text-xl font-bold text-green-700 mb-4">
                    Create Task
                </h2>

                {/* TITLE */}
                <input
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                {/* DESCRIPTION */}
                <textarea
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                {/* AI BUTTON */}
                <button
                    onClick={generateSummary}
                    disabled={aiLoading || !title || !description}
                    className="w-full mb-3 bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:opacity-50"
                >
                    {aiLoading ? "Generating..." : "✨ Generate Summary (AI+)"}
                </button>

                {/* SUMMARY */}
                <textarea
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                />

                {/* DUE DATE */}
                <input
                    type="date"
                    className="w-full p-2 border rounded mb-3"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                {/* PROJECT DROPDOWN */}
                <select
                    className="w-full p-2 border rounded mb-4"
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                >
                    <option value="">Select Project</option>
                    {projects.map((p) => (
                        <option key={p._id} value={p._id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                {/* ACTIONS */}
                <div className="flex justify-end gap-2">

                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 rounded"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-4 py-2 bg-green-600 text-white rounded"
                    >
                        {loading ? "Creating..." : "Create Task"}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default CreateTaskModal;