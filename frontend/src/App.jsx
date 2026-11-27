import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [workingTaskId, setWorkingTaskId] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);

    try {
      const response = await fetch("/tasks");

      if (!response.ok) {
        throw new Error("Failed to load tasks");
      }

      const data = await response.json();
      setTasks(data);
      setError("");
    } catch (error) {
      console.error(error);
      setError("Could not load tasks. Check your backend.");
    } finally {
      setLoading(false);
    }
  }

  async function addTask(event) {
    event.preventDefault();

    if (title.trim() === "" || saving) return;

    setSaving(true);
    setError("");

    try {
      const response = await fetch("/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          completed: false,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      const savedTask = await response.json();

      setTasks((previousTasks) => [...previousTasks, savedTask]);

      setTitle("");
    } catch (error) {
      console.error(error);
      setError("Could not create task.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleTask(task) {
    if (workingTaskId !== null) return;

    setWorkingTaskId(task.id);
    setError("");

    try {
      const response = await fetch(`/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: task.title,
          completed: !task.completed,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const updatedTask = await response.json();

      setTasks((previousTasks) =>
        previousTasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
      );
    } catch (error) {
      console.error(error);
      setError("Could not update task.");
    } finally {
      setWorkingTaskId(null);
    }
  }

  async function deleteTask(id) {
    if (workingTaskId !== null) return;

    setWorkingTaskId(id);
    setError("");

    try {
      const response = await fetch(`/tasks/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id),
      );
    } catch (error) {
      console.error(error);
      setError("Could not delete task.");
    } finally {
      setWorkingTaskId(null);
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="container">
      <div className="header">
        <div>
          <h1>My Task Manager</h1>
          <p>Stay organized and track your progress.</p>
        </div>

        <div className="task-count">
          <strong>
            {completedCount}/{tasks.length}
          </strong>
          <span>Completed</span>
        </div>
      </div>

      <form onSubmit={addTask} className="task-form">
        <input
          type="text"
          value={title}
          placeholder="What needs to be done?"
          onChange={(event) => setTitle(event.target.value)}
        />

        <button type="submit" disabled={saving || !title.trim()}>
          {saving ? "Saving..." : "Add Task"}
        </button>
      </form>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <h2>Your Tasks</h2>

      {loading ? (
        <p className="status">Loading tasks...</p>
      ) : tasks.length === 0 && !error ? (
        <div className="empty-state">
          <h3>No tasks yet</h3>
          <p>Add a task to get started.</p>
        </div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.completed}
                  disabled={workingTaskId !== null}
                  onChange={() => toggleTask(task)}
                />

                <span className={task.completed ? "completed" : ""}>
                  {task.title}
                </span>
              </label>

              <button
                className="delete-btn"
                type="button"
                disabled={workingTaskId !== null}
                onClick={() => deleteTask(task.id)}
              >
                {workingTaskId === task.id ? "Working..." : "Delete"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;
