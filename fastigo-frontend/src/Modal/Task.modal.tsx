enum TaskStatus {
    TODO = "TODO",
    IN_PROGRESS = "IN_PROGRESS",
    DONE = "DONE",
}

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

type Props = {
    task: Task | null;
    projectName: string;
    onClose: () => void;
    onEdit: (task: Task) => void;
    onDelete: (task: Task) => void;
};

const TaskViewModal = ({
    task,
    projectName,
    onClose,
    onEdit,
    onDelete,
}: Props) => {
    if (!task) return null;

    const formatDate = (date?: string) => {
        if (!date) return "-";
        return new Date(date).toLocaleString();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-5 max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-blue-700">{task.title}</h2>
                        <p className="text-xs text-gray-400 break-all">Task ID: {task._id}</p>
                    </div>

                    <button onClick={onClose} className="text-gray-500 hover:text-black">
                        ✕
                    </button>
                </div>

                <div className="space-y-3 text-sm">
                    <Info label="Project Name" value={projectName} />
                    <Info label="Project ID" value={task.projectId} />
                    <Info label="Status" value={task.status} />
                    <Info label="Due Date" value={formatDate(task.dueDate)} />
                    <Info label="Created At" value={formatDate(task.createdAt)} />
                    <Info label="Updated At" value={formatDate(task.updatedAt)} />

                    <div>
                        <p className="font-semibold text-gray-700">Description</p>
                        <p className="text-gray-600 mt-1 bg-gray-50 p-3 rounded-lg">
                            {task.description}
                        </p>
                    </div>

                    <div>
                        <p className="font-semibold text-gray-700">AI Summary</p>
                        <p className="text-gray-600 mt-1 bg-blue-50 p-3 rounded-lg">
                            {task.summary || "No summary available"}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 mt-6">
                    <button
                        onClick={() => onEdit(task)}
                        className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(task)}
                        className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

const Info = ({ label, value }: { label: string; value: string }) => (
    <div>
        <p className="font-semibold text-gray-700">{label}</p>
        <p className="text-gray-600 break-all">{value}</p>
    </div>
);

export default TaskViewModal;