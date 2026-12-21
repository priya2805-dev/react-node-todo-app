
import { useContext, useEffect, useState } from "react";
import { todoContext } from "./Contetx";
import { useNavigate } from "react-router-dom";

const TaskList = () => {
  const navigate = useNavigate();

  const [task, setTask] = useState([]);

  const { setEditTask } = useContext(todoContext);

  // Fetch tasks
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("http://localhost:3000");
      const data = await res.json();
      setTask(data);
    }

    fetchData();
  }, []);

  // Delete task
  const handleDelete = async (id) => {
    await fetch(`http://localhost:3000/${id}`, {
      method: "DELETE",
    });

    setTask((prev) => prev.filter((v) => v._id !== id));
  };

  // Edit task
  const handleEdit = (v) => {
    setEditTask(v);
    navigate(`/edit/${v._id}`);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-2xl font-bold text-center mb-6">
          Todo App
        </h1>

        {/* Add Task Button */}
        <button
          onClick={() => navigate("/add")}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 mb-6"
        >
          + Add Task
        </button>

        {/* Task List */}
        <div className="space-y-3">

          {task
            .filter((v) => v.taskName && v.taskDescription)
            .map((v) => (
              <div
                key={v._id}
                className="flex justify-between items-center gap-3 border p-4 rounded-lg"
              >

                <div className="flex-1 min-w-0">
                  <h2 className="font-semibold text-slate-800">
                    {v.taskName}
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    {v.taskDescription}
                  </p>
                </div>

                {/* Edit Button */}
                <button
                  onClick={() => handleEdit(v)}
                  className="bg-blue-100 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-200"
                >
                  Edit
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(v._id)}
                  className="bg-red-100 text-red-600 px-3 py-2 rounded-lg hover:bg-red-200"
                >
                  Delete
                </button>

              </div>
            ))}

        </div>

        {task.filter((v) => v.taskName && v.taskDescription).length === 0 && (
          <p className="text-center text-slate-400 py-6">
            No tasks added yet.
          </p>
        )}

      </div>
    </div>
  );
};

export default TaskList;
