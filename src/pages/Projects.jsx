import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);

  const [selectedUser, setSelectedUser] = useState("");

  // 🔹 Fetch Projects
  const fetchProjects = async () => {
    const res = await api.get("/projects");
    setProjects(res.data);
  };

  // 🔹 Fetch Users
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  // 🔹 Create / Update Project
  const handleSubmit = async () => {
    if (!title) return alert("Title required");

    try {
      if (editId) {
        await api.put(`/projects/${editId}`, { title, description });
        setEditId(null);
      } else {
        await api.post("/projects", {
          title,
          description,
          members: [],
        });
      }

      setTitle("");
      setDescription("");
      fetchProjects();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  // 🔹 Delete Project
  const deleteProject = async (id) => {
    if (!confirm("Delete project?")) return;

    await api.delete(`/projects/${id}`);
    fetchProjects();
  };

  // 🔹 Edit Project
  const editProject = (p) => {
    setTitle(p.title);
    setDescription(p.description);
    setEditId(p._id);
  };

  // 🔹 Add Member
  const addMember = async (projectId) => {
    if (!selectedUser) return alert("Select user");

    try {
      await api.put(`/projects/${projectId}/add-member`, {
        userId: selectedUser,
      });

      setSelectedUser("");
      fetchProjects();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <div className="p-6">

      {/* 🔥 CREATE / UPDATE */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-bold mb-4">
          {editId ? "Update Project" : "Create Project"}
        </h2>

        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update Project" : "Create Project"}
        </button>
      </div>

      {/* 🔥 PROJECT LIST */}
      <div className="grid gap-4">

        {projects.length === 0 && (
          <p className="text-center text-gray-500">No projects found</p>
        )}

        {projects.map((p) => (
          <div
            key={p._id}
            className="bg-white p-5 rounded-xl shadow border hover:shadow-md transition"
          >

            {/* 🔹 Title */}
            <h3 className="text-lg font-semibold">{p.title}</h3>

            {/* 🔹 Description */}
            <p className="text-gray-600">{p.description}</p>

            {/* 🔹 Members */}
            <p className="text-sm text-gray-500 mt-2">
              👥 {p.members?.length > 0
                ? p.members.map((m) => m.name).join(", ")
                : "No members"}
            </p>

            {/* 🔹 Add Member */}
            <div className="flex gap-2 mt-3">

              <select
                className="border p-2 rounded"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              >
                <option value="">Select User</option>

                {users.map((u) => (
                  <option key={u._id} value={u._id}>
                    {u.name}
                  </option>
                ))}
              </select>

              <button
                onClick={() => addMember(p._id)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Add
              </button>

            </div>

            {/* 🔹 Actions */}
            <div className="flex gap-2 mt-3">

              <button
                onClick={() => editProject(p)}
                className="bg-yellow-400 px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProject(p._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}