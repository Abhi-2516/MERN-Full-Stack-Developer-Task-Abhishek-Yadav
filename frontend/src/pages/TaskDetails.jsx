import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    try {
      const res = await API.get(`/tasks/${id}`);
      setTask(res.data);
    } catch (error) {
      alert("Failed to load task details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  if (!task) {
    return <p className="p-6">Task not found</p>;
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="text-blue-600 mb-4"
      >
        ← Back
      </button>

      <div className="bg-gray-100 p-5 rounded">
        <h1 className="text-2xl font-bold mb-2">{task.title}</h1>

        <p className="mb-2">
          <strong>Status:</strong> {task.status}
        </p>

        <p className="mb-2">
          <strong>Priority:</strong> {task.priority}
        </p>

        <p className="mb-2">
          <strong>Due Date:</strong>{" "}
          {new Date(task.dueDate).toDateString()}
        </p>

        <p className="mt-4">
          <strong>Description:</strong>
        </p>

        <p className="text-gray-700">
          {task.description || "No description provided."}
        </p>
      </div>
    </div>
  );
};

export default TaskDetails;
