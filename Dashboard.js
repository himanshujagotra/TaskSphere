import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState("");
  const [loading, setLoading] = useState(false);

  // ================= GET USER =================
  useEffect(() => {
    const uid = localStorage.getItem("userId");
    const uname = localStorage.getItem("userName");

    if (!uid) {
      alert("Please login first ❌");
      return;
    }

    setUserId(uid);
    setUser(uname);
  }, []);

  // ================= FETCH TASKS =================
  const fetchTasks = async (uid) => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/tasks/${uid}`);
      setTasks(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch tasks ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchTasks(userId);
  }, [userId]);

  // ================= ADD TASK =================
  const handleAddTask = async () => {
    if (!title.trim()) return alert("Title required ❌");

    try {
      await axios.post("http://localhost:5000/api/tasks", {
        title,
        description,
        due_date: dueDate,
        user_id: userId,
      });

      setTitle("");
      setDescription("");
      setDueDate("");

      fetchTasks(userId);
    } catch (error) {
      console.error(error);
      alert("Failed to add task ❌");
    }
  };

  // ================= COMPLETE TASK =================
  const markComplete = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        status: "completed",
      });
      fetchTasks(userId);
    } catch (error) {
      alert("Update failed ❌");
    }
  };

  // ================= DELETE TASK =================
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      fetchTasks(userId);
    } catch (error) {
      alert("Delete failed ❌");
    }
  };

  return (
    <div className="dashboard">
      <h1 className="welcome">👋 Welcome, {user || "User"}</h1>

      {/* ================= ADD TASK ================= */}
      <div className="task-box">
        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button onClick={handleAddTask}>➕ Add Task</button>
      </div>

      {/* ================= TASK LIST ================= */}
      <div className="task-container">
        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks found 😴</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="task-card">
              <h3>{task.title}</h3>
              <p>{task.description || "No description"}</p>
              <p className="date">
                📅 {task.due_date || "No date"}
              </p>

              <span className={`status ${task.status}`}>
                {task.status}
              </span>

              <div className="actions">
                {task.status !== "completed" && (
                  <button onClick={() => markComplete(task.id)}>✅</button>
                )}
                <button onClick={() => deleteTask(task.id)}>🗑️</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;