export default function TaskCard({ task, updateStatus }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow border hover:shadow-md transition">

      {/* 🔹 Title */}
      <h3 className="text-lg font-semibold">{task.title}</h3>

      {/* 🔹 Description */}
      <p className="text-gray-600">{task.description}</p>

      {/* 🔹 Project + User */}
      <div className="flex justify-between text-sm mt-2 text-gray-500">
        <span>📁 {task.projectId?.title || "No Project"}</span>
        <span>👤 {task.assignedTo?.name || "Unassigned"}</span>
      </div>

      {/* 🔹 Status Badge */}
      <p className="mt-2 font-medium">
        Status:
        <span
          className={`ml-2 px-2 py-1 rounded text-white text-xs
            ${task.status === "To Do" && "bg-gray-500"}
            ${task.status === "In Progress" && "bg-blue-500"}
            ${task.status === "Completed" && "bg-green-500"}
          `}
        >
          {task.status}
        </span>
      </p>

      {/* 🔹 Actions */}
      <div className="flex gap-2 mt-3">

        <button
          onClick={() => updateStatus(task._id, "To Do")}
          className={`px-3 py-1 rounded text-sm
            ${
              task.status === "To Do"
                ? "bg-gray-600 text-white"
                : "bg-gray-200"
            }`}
        >
          To Do
        </button>

        <button
          onClick={() => updateStatus(task._id, "In Progress")}
          className={`px-3 py-1 rounded text-sm
            ${
              task.status === "In Progress"
                ? "bg-blue-600 text-white"
                : "bg-blue-200"
            }`}
        >
          In Progress
        </button>

        <button
          onClick={() => updateStatus(task._id, "Completed")}
          className={`px-3 py-1 rounded text-sm
            ${
              task.status === "Completed"
                ? "bg-green-600 text-white"
                : "bg-green-200"
            }`}
        >
          Done
        </button>

      </div>

    </div>
  );
}