import API from "../services/api";
import { useNavigate } from "react-router-dom";

const TaskCard = ({ task, refreshTasks }) => {
    const navigate = useNavigate();

    const priorityColor = (priority) => {
        if (priority === "high") return "bg-red-200";
        if (priority === "medium") return "bg-yellow-200";
        return "bg-green-200";
    };

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            await API.delete(`/tasks/${task._id}`);
            refreshTasks();
        }
    };

    const toggleStatus = async () => {
        await API.put(`/tasks/${task._id}`, {
            status: task.status === "pending" ? "completed" : "pending",
        });
        refreshTasks();
    };

    return (
        <div className={`p-4 mb-3 rounded ${priorityColor(task.priority)}`}>
            {/* Clickable title → Task Details */}
            <h2
                className="font-bold text-lg text-blue-700 cursor-pointer"
                onClick={() => navigate(`/tasks/${task._id}`)}
            >
                {task.title}
            </h2>

            <p className="text-sm mt-1">Status: {task.status}</p>
            <p className="text-sm">
                Due: {new Date(task.dueDate).toDateString()}
            </p>

            <div className="flex gap-4 mt-3">
                <button onClick={toggleStatus} className="text-blue-600 text-sm">
                    Mark {task.status === "pending" ? "Completed" : "Pending"}
                </button>

                <button
                    onClick={() => navigate(`/tasks/edit/${task._id}`)}
                    className="text-green-600 text-sm"
                >
                    Edit
                </button>

                <button onClick={handleDelete} className="text-red-600 text-sm">
                    Delete
                </button>
            </div>

        </div>
    );
};

export default TaskCard;
