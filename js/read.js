// Member 3: Read feature
let students = [];

async function renderTable(search = "") {
    const tbody = document.querySelector("#student-table tbody");
    const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
    const result = await apiRequest(`read.php${query}`, "GET");

    tbody.innerHTML = "";

    if (!result.success || !Array.isArray(result.data) || result.data.length === 0) {
        students = [];
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 4;
        cell.textContent = "No records yet";
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    students = result.data;

    students.forEach((student) => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        row.appendChild(nameCell);

        const courseCell = document.createElement("td");
        courseCell.textContent = student.course;
        row.appendChild(courseCell);

        const yearCell = document.createElement("td");
        yearCell.textContent = student.year_level;
        row.appendChild(yearCell);

        const actionsCell = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(student.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteStudent(student.id));

        actionsCell.appendChild(editBtn);
        actionsCell.appendChild(deleteBtn);
        row.appendChild(actionsCell);

        tbody.appendChild(row);
    });
}

document.getElementById("search").addEventListener("input", (e) => {
    renderTable(e.target.value);
});

document.addEventListener("DOMContentLoaded", () => {
    renderTable();
});