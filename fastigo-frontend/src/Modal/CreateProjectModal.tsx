import { useState } from "react";
import axios from "axios";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
};

const CreateProjectModal = ({ isOpen, onClose, onSuccess }: Props) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    if (!isOpen) return null;

    const handleSubmit = async () => {
        try {
            setLoading(true);

            await axios.post(
                `${import.meta.env.VITE_API_URL}/project/create`,
                {
                    name,
                    description,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            setName("");
            setDescription("");

            onSuccess(); // refresh projects
            onClose();   // close modal
        } catch (err) {
            console.log("Project create error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

            <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">

                <h2 className="text-xl font-bold text-blue-700 mb-4">
                    Create Project
                </h2>

                {/* NAME */}
                <input
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Project Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                {/* DESCRIPTION */}
                <textarea
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Project Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                {/* ACTIONS */}
                <div className="flex justify-end gap-2">

                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm bg-gray-200 rounded"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="px-4 py-2 text-sm bg-blue-600 text-white rounded"
                    >
                        {loading ? "Creating..." : "Create"}
                    </button>

                </div>

            </div>
        </div>
    );
};

export default CreateProjectModal;