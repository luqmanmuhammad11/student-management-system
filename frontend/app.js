const list = document.getElementById("students");
const total = document.getElementById("total");
const message = document.getElementById("message");

async function loadStudents() {
  list.innerHTML = '<tr><td colspan="5">Loading students...</td></tr>';
  try {
    const response = await fetch("/api/students");
    if (!response.ok) throw new Error("API request failed");
    const students = await response.json();
    total.textContent = students.length;
    if (!students.length) {
      list.innerHTML = '<tr><td colspan="5">No students yet. Add your first student above.</td></tr>';
      return;
    }
    list.innerHTML = "";
    students.forEach(student => {
      const row = document.createElement("tr");
      [student.id, student.name, student.email, student.course].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      const action = document.createElement("td");
      const button = document.createElement("button");
      button.className = "delete";
      button.textContent = "Delete";
      button.addEventListener("click", () => deleteStudent(student.id));
      action.appendChild(button);
      row.appendChild(action);
      list.appendChild(row);
    });
  } catch (error) {
    list.innerHTML = '<tr><td colspan="5">Could not connect to the API. Check Docker containers.</td></tr>';
    total.textContent = "—";
  }
}

async function deleteStudent(id) {
  if (!confirm("Delete this student record?")) return;
  const response = await fetch(`/api/students/${id}`, { method: "DELETE" });
  const result = await response.json();
  message.textContent = result.message || result.error;
  await loadStudents();
}

document.getElementById("student-form").addEventListener("submit", async event => {
  event.preventDefault();
  message.textContent = "";
  const data = Object.fromEntries(new FormData(event.target).entries());
  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Could not add student");
    event.target.reset();
    message.textContent = "Student added successfully.";
    await loadStudents();
  } catch (error) {
    message.textContent = error.message;
  }
});

document.getElementById("refresh").addEventListener("click", loadStudents);
loadStudents();
