import React, { useState } from "react";
import axios from "axios";

function TaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return alert("Title is required ❌");
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/tasks", {  // ✅ FIXED URL
        user_id: localStorage.getItem("userId"),
        title,
        description,
        due_date: dueDate,   // ✅ FIXED FIELD
      });

      // Clear form
      setTitle("");
      setDescription("");
      setDueDate("");

      fetchTasks();

    } catch (error) {
      console.error(error);
      alert("Failed to add task ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Task title"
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

      <button disabled={loading}>
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;