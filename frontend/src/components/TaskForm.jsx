import { useEffect, useState } from "react";
import API from "../services/api";

const TaskForm = ({ refreshTasks }) => {
  const loggedUser = JSON.parse(localStorage.getItem("user"));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [assignedTo, setAssignedTo] = useState(loggedUser.id);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const isAdmin = loggedUser.role === "admin";

  // Fetch users only if admin
  useEffect(() => {
    if (isAdmin) {
      API.get("/users")
        .then((res) => setUsers(res.data))
        .catch((err) => console.error(err));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !dueDate) {
      alert("Title and Due Date are required");
      return;
    }

    setLoading(true);

    try {
      await API.post("/tasks", {
        title,
        description,
        dueDate,
        priority,
        assignedTo,
      });

      // Reset form
      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("medium");
      setAssignedTo(loggedUser.id);

      refreshTasks();
    } catch (error) {
      alert("Failed to create task");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-4 rounded mb-6"
    >
      <h2 className="text-lg font-semibold mb-3">Create Task</h2>

      <input
        type="text"
        placeholder="Task title"
        className="w-full mb-2 p-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Task description"
        className="w-full mb-2 p-2 border rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="date"
        className="w-full mb-2 p-2 border rounded"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <select
        className="w-full mb-2 p-2 border rounded"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="high">High Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="low">Low Priority</option>
      </select>

      {/* Admin-only user assignment */}
      {isAdmin && (
        <select
          className="w-full mb-3 p-2 border rounded"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        >
          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {loading ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;
