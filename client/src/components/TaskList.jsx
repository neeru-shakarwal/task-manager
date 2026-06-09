function TaskList({
  tasks,
  deleteTask,
  toggleTask,
}) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No tasks available.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="bg-white border rounded-xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
        >
          <div>
            <h4 className="font-semibold text-lg text-slate-800">
              {task.title}
            </h4>

            <span
              className={`inline-block mt-2 px-3 py-1 text-sm font-medium rounded-full ${
                task.status === "Completed"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {task.status}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() =>
                toggleTask(task)
              }
              className={`px-4 py-2 rounded-lg text-white transition ${
                task.status === "Pending"
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-yellow-500 hover:bg-yellow-600"
              }`}
            >
              {task.status === "Pending"
                ? "Complete"
                : "Mark Pending"}
            </button>

            <button
              onClick={() =>
                deleteTask(task._id)
              }
              className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;