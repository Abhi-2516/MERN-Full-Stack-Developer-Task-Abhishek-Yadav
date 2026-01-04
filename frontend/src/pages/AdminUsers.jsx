import { useEffect, useState } from "react";
import API from "../services/api";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    if (window.confirm("Delete this user?")) {
      await API.delete(`/users/${id}`);
      fetchUsers();
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>

      {users.map((user) => (
        <div
          key={user._id}
          className="flex justify-between items-center p-3 mb-2 bg-gray-100 rounded"
        >
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm">{user.email}</p>
            <p className="text-xs text-gray-500">Role: {user.role}</p>
          </div>

          {user.role !== "admin" && (
            <button
              onClick={() => deleteUser(user._id)}
              className="text-red-600 text-sm"
            >
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminUsers;
