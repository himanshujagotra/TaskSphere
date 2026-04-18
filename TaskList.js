import React from "react";
import axios from "axios";

function TaskList({ tasks, fetchTasks }) {

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`); // ✅ FIXED
      fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Delete failed ❌");
    }
  };

  const markComplete = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        status: "completed",
      });
      fetchTasks();
    } catch (error) {
      alert("Update failed ❌");
    }
  };

  return (
    <div>
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks available 😴</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <h3>📌 {task.title}</h3>
            <p>{task.description || "No description"}</p>

            {/* ✅ FIXED FIELD */}
            <p>📅 {task.due_date || "No date"}</p>

            <p style={{ color: task.status === "completed" ? "green" : "orange" }}>
              {task.status}
            </p>

            <button
              className="btn complete"
              onClick={() => markComplete(task.id)}
              disabled={task.status === "completed"}  // ✅ UX improvement
            >
              ✔
            </button>

            <button
              className="btn delete"
              onClick={() => deleteTask(task.id)}
            >
              🗑️
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;