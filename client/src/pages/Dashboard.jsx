import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Swal from "sweetalert2";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");

      setTasks(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const addTask = async (taskData) => {
    try {
      await API.post("/tasks", taskData);

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (id) => {
    const result = await Swal.fire({
      title: "Delete Task?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/tasks/${id}`);

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed",
  ).length;

  const pendingTasks = tasks.filter((task) => task.status === "Pending").length;

  const toggleTask = async (task) => {
    try {
      const updatedTask = {
        ...task,
        status: task.status === "Pending" ? "Completed" : "Pending",
      };

      await API.put(`/tasks/${task._id}`, updatedTask);

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800">Task Manager</h1>

          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-4">
        {/* Welcome */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold">
            Welcome,
            {user?.name} 👋
          </h2>

          <p className="text-gray-500">Manage your tasks efficiently</p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="text-gray-500">Total Tasks</h3>

            <p className="text-3xl font-bold">{totalTasks}</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="text-gray-500">Pending</h3>

            <p className="text-3xl font-bold text-yellow-500">{pendingTasks}</p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow">
            <h3 className="text-gray-500">Completed</h3>

            <p className="text-3xl font-bold text-green-500">
              {completedTasks}
            </p>
          </div>
        </div>

        {/* Add Task */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Add New Task</h3>

          <TaskForm addTask={addTask} />
        </div>

        {/* Task List */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4">My Tasks</h3>

          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No tasks found.
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
