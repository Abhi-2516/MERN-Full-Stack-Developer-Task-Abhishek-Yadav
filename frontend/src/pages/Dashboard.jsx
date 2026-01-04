import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";



const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();


    const fetchTasks = async () => {
        try {
            const res = await API.get(`/tasks?page=${page}&limit=5`);
            setTasks(res.data.tasks);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error("Failed to fetch tasks", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [page]);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="p-6 max-w-3xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">My Tasks</h1>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-1 rounded"
                >
                    Logout
                </button>
            </div>
            <TaskForm refreshTasks={fetchTasks} />
            {/* Task List */}
            {tasks.length === 0 ? (
                <p className="text-gray-500">No tasks assigned.</p>
            ) : (
                tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        refreshTasks={fetchTasks}
                    />
                ))
            )}

            {/* Pagination */}
            <div className="flex justify-center gap-4 mt-6">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    Prev
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
