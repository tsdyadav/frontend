import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      const res = await api.get("/tasks/stats/dashboard");
      setStats(res.data);
    };

    fetchStats();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-100 p-4 rounded">Total: {stats.total}</div>
        <div className="bg-green-100 p-4 rounded">Completed: {stats.completed}</div>
        <div className="bg-yellow-100 p-4 rounded">Pending: {stats.pending}</div>
        <div className="bg-red-100 p-4 rounded">Overdue: {stats.overdue}</div>
      </div>

      <button
        onClick={() => navigate("/tasks")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Go to Tasks
      </button>
    </div>
  );
}