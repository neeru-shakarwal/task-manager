import { useState } from "react";

function TaskForm({ addTask }) {
const [title, setTitle] = useState("");
const [error, setError] = useState("");

const submitHandler = (e) => {
e.preventDefault();

if (!title.trim()) {
  setError("Task title is required");
  return;
}

if (title.trim().length < 3) {
  setError(
    "Task title must be at least 3 characters"
  );
  return;
}

addTask({
  title,
  status: "Pending",
});

setTitle("");
setError("");


};

return ( <form
   onSubmit={submitHandler}
   className="space-y-3"
 > <div>
<input
type="text"
value={title}
placeholder="Enter task title"
onChange={(e) => {
setTitle(e.target.value);
setError("");
}}
className={`w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            error
              ? "border-red-500"
              : "border-gray-300"
          }`}
/>


    {error && (
      <p className="mt-1 text-sm text-red-500">
        {error}
      </p>
    )}
  </div>

  <button
    type="submit"
    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
  >
    Add Task
  </button>
</form>


);
}

export default TaskForm;
