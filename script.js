const API_URL = "https://remindy-backend-qgpt.onrender.com/api/tasks";


document.getElementById("taskForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value.trim();
  const email = document.getElementById("email").value.trim();
  const time = document.getElementById("time").value;

  if (!title || !email || !time) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, email, time })
  });

  e.target.reset();
  loadTasks();
});

async function loadTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <small>⏰ ${task.time} · ${task.email}</small>
      </div>
      <div>
        ${
          task.completed
            ? "<span>✅ Done</span>"
            : `<button onclick="completeTask('${task._id}')">Mark Done</button>`
        }
      </div>
    `;
    list.appendChild(li);
  });
}

async function completeTask(id) {
  await fetch(`${API_URL}/${id}/complete`, { method: "PATCH" });
  loadTasks();
}

loadTasks();
