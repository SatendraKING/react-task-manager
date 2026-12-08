import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    { text: "Learn Docker", done: true },
    { text: "Push image to GHCR", done: true },
    { text: "Deploy on Kubernetes", done: false },
  ]);

  const addTask = () => {
    if (!task.trim()) return;

    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "3rem",
            marginBottom: "10px",
          }}
        >
          🚀 DevOps Task Manager
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Docker • GitHub Actions • GHCR • Kubernetes
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "30px",
          }}
        >
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a new task..."
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              fontSize: "16px",
            }}
          />

          <button
            onClick={addTask}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding: "14px 24px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Add Task
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gap: "15px",
          }}
        >
          {tasks.map((t, index) => (
            <div
              key={index}
              style={{
                background: "#1e293b",
                padding: "18px",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  textDecoration: t.done ? "line-through" : "none",
                  color: t.done ? "#22c55e" : "white",
                  fontSize: "18px",
                }}
              >
                {t.done ? "✅" : "⏳"} {t.text}
              </span>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => toggleTask(index)}
                  style={{
                    background: "#16a34a",
                    color: "white",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Toggle
                </button>

                <button
                  onClick={() => deleteTask(index)}
                  style={{
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "40px",
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          <p>Hosted on AWS EC2 | K3s | GitHub Actions | GHCR</p>
        </div>
      </div>
    </div>
  );
}

export default App;
