import { useState } from "react";
import axios from "axios";

type Project = {
    _id: string;
    name: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
};

type Props = {
    projects: Project[];
    loadingProjects: boolean;
    onProjectUpdated: () => void;
};

const ProjectBox = ({ projects, loadingProjects, onProjectUpdated }: Props) => {
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [editName, setEditName] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [updating, setUpdating] = useState(false);
    const [deleteProject, setDeleteProject] = useState<Project | null>(null);
    const [deleting, setDeleting] = useState(false);


    const token = localStorage.getItem("token");

    const openEditModal = (project: Project) => {
        setEditingProject(project);
        setEditName(project.name);
        setEditDescription(project.description || "");
    };

    const openDeleteModal = (project: Project) => {
        setDeleteProject(project);
    };

    const confirmDeleteProject = async () => {
        if (!deleteProject) return;

        try {
            setDeleting(true);

            await axios.delete(
                `${import.meta.env.VITE_API_URL}/project/delete/${deleteProject._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setDeleteProject(null);
            onProjectUpdated();
        } catch (err: any) {
            alert(
                err?.response?.data?.message ||
                "Failed to delete project"
            );
        } finally {
            setDeleting(false);
        }
    };

    const updateProject = async () => {
        if (!editingProject) return;

        try {
            setUpdating(true);

            await axios.put(
                `${import.meta.env.VITE_API_URL}/project/update/${editingProject._id}`,
                {
                    name: editName,
                    description: editDescription,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setEditingProject(null);
            onProjectUpdated();
        } catch (err: any) {
            alert(err?.response?.data?.message || "Project update failed");
        } finally {
            setUpdating(false);
        }
    };

    const formatDate = (date?: string) => {
        if (!date) return "-";
        return new Date(date).toLocaleString();
    };

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                {loadingProjects && <p className="text-gray-500">Loading projects...</p>}

                {projects.map((p) => (
                    <div key={p._id} className="relative bg-white p-3 sm:p-4 rounded-xl shadow border">

                        <button
                            onClick={() => openEditModal(p)}
                            className="absolute top-3 right-3 text-blue-600 hover:text-blue-800"
                        >
                            ✏️
                        </button>

                        <button
                            onClick={() => openDeleteModal(p)}
                            className="absolute top-3 right-10 text-red-600 hover:text-red-800"
                            title="Delete Project"
                        >
                            🗑️
                        </button>

                        <h2 className="font-semibold text-blue-700 text-sm sm:text-base pr-8">
                            {p.name}
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            {p.description || "No description"}
                        </p>

                        <div className="mt-3 text-[11px] sm:text-xs text-gray-400 break-all space-y-1">
                            <p><b>ID:</b> {p._id}</p>
                            <p><b>Created:</b> {formatDate(p.createdAt)}</p>
                            <p><b>Updated:</b> {formatDate(p.updatedAt)}</p>
                        </div>
                    </div>
                ))}
            </div>

            {editingProject && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
                        <h2 className="text-lg font-semibold text-blue-700 mb-4">
                            Edit Project
                        </h2>

                        <input
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full mb-4 rounded-lg border border-blue-200 p-3"
                            placeholder="Project name"
                        />

                        <textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="w-full mb-4 rounded-lg border border-blue-200 p-3"
                            placeholder="Project description"
                            rows={4}
                        />

                        <div className="flex gap-2 justify-end">
                            <button
                                onClick={() => setEditingProject(null)}
                                className="px-4 py-2 rounded-lg border"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={updateProject}
                                disabled={updating}
                                className="px-4 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-60"
                            >
                                {updating ? "Updating..." : "Update"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {
                deleteProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">

                            <div className="text-center">

                                <div className="text-5xl mb-3">
                                    ⚠️
                                </div>

                                <h2 className="text-xl font-bold text-red-600">
                                    Delete Project
                                </h2>

                                <p className="mt-3 text-gray-600">
                                    Are you sure you want to delete
                                    <span className="font-semibold">
                                        {" "} "{deleteProject.name}"{" "}
                                    </span>
                                    ?
                                </p>

                                <p className="mt-3 text-sm text-red-500">
                                    This action cannot be undone.
                                    <br />
                                    All tasks associated with this project will be
                                    permanently deleted.
                                </p>

                            </div>

                            <div className="flex gap-3 mt-6">

                                <button
                                    onClick={() => setDeleteProject(null)}
                                    className="flex-1 border rounded-lg py-2 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={confirmDeleteProject}
                                    disabled={deleting}
                                    className="flex-1 bg-red-600 text-white rounded-lg py-2 hover:bg-red-700 disabled:opacity-60"
                                >
                                    {deleting
                                        ? "Deleting..."
                                        : "Delete Permanently"}
                                </button>

                            </div>
                        </div>
                    </div>
                )
            }
        </>
    );
};

export default ProjectBox;