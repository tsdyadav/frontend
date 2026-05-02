import { useEffect, useState } from "react";
import api from "../api/axios";
import TaskCard from "../components/TaskCard";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState("");

  const [loading, setLoading] = useState(false);

  // 🔹 Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log("Fetch error:", err.response?.data);
    }
  };

  // 🔹 Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.log("Project error:", err.response?.data);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects(); // ✅ IMPORTANT
  }, []);

  // 🔹 Create Task (FIXED)
  const createTask = async () => {
    if (!title || !projectId) {
      alert("Select project + enter title");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/tasks", {
        title,
        projectId, // ✅ REQUIRED
      });

      console.log("Created:", res.data);

      setTitle("");
      setProjectId("");
      fetchTasks();
    } catch (err) {
      console.log("Create error:", err.response?.data);
      alert(err.response?.data?.msg || "Task creation failed");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Update Status
  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}/status`, { status });
      fetchTasks();
    } catch (err) {
      console.log("Update error:", err.response?.data);
    }
  };

  // 🔹 Delete Task
  const deleteTask = async (id) => {
    if (!confirm("Delete this task?")) return;

    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log("Delete error:", err.response?.data);
    }
  };

  return (
    <div className="p-6">

      {/* 🔥 CREATE TASK */}
      <div className="bg-white p-4 rounded-xl shadow mb-4 flex gap-2">

        <input
          className="border p-2 rounded w-full"
          placeholder="Enter task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* 🔥 PROJECT DROPDOWN */}
        <select
          className="border p-2 rounded"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
        >
          <option value="">Select Project</option>

          {projects.map((p) => (
            <option key={p._id} value={p._id}>
              {p.title}
            </option>
          ))}
        </select>

        <button
          onClick={createTask}
          disabled={loading}
          className={`px-4 py-2 rounded text-white ${
            loading ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {loading ? "Adding..." : "Add"}
        </button>

      </div>

      {/* 🔥 TASK LIST */}
      <div className="grid gap-4">

        {tasks.length === 0 && (
          <p className="text-center text-gray-500">No tasks found</p>
        )}

        {tasks.map((task) => (
          <div key={task._id} className="relative">

            <TaskCard task={task} updateStatus={updateStatus} />

            <button
              onClick={() => deleteTask(task._id)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700"
            >
              ✕
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}