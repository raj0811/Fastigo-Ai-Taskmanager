import axios from "axios";

type Task = {
    _id: string;
    title: string;
};

type Props = {
    task: Task | null;
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
};

const DeleteTaskModal = ({ task, isOpen, onClose, onSuccess }: Props) => {
    const token = localStorage.getItem("token");

    if (!isOpen || !task) return null;

    const deleteTask = async () => {
        try {
            await axios.delete(
                `${import.meta.env.VITE_API_URL}/task/delete/${task._id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            onSuccess();
        } catch (err: any) {
            alert(
                err?.response?.data?.message ||
                "Task delete failed"
            );
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl text-center">
                <div className="text-5xl mb-3">⚠️</div>

                <h2 className="text-xl font-bold text-red-600">
                    Delete Task
                </h2>

                <p className="mt-3 text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-semibold">"{task.title}"</span>?
                </p>

                <p className="mt-3 text-sm text-red-500">
                    This action cannot be undone. This task will be permanently deleted.
                </p>

                <div className="flex gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="flex-1 border rounded-lg py-2 hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={deleteTask}
                        className="flex-1 bg-red-600 text-white rounded-lg py-2 hover:bg-red-700"
                    >
                        Delete Permanently
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteTaskModal;