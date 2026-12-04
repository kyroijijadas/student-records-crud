function startEdit(id) {
  const student = students.find((record) => String(record.id) === String(id));
  if (!student) {
    alert("Student record not found.");
    return;
  }

  document.getElementById("student-id").value = student.id;
  document.getElementById("name").value = student.name;
  document.getElementById("course").value = student.course;
  document.getElementById("year").value = student.year_level;
  document.getElementById("save-btn").textContent = "Update Student";
  document.getElementById("cancel-btn").hidden = false;
  document.getElementById("name").focus();
}

async function updateStudent(id, student) {
  try {
    const result = await apiRequest("update.php", "PUT", { id, ...student });
    if (!result.success) {
      alert(result.message || "Update failed.");
      return;
    }

    resetForm();
    renderTable(document.getElementById("search").value);
  } catch (error) {
    alert("Could not reach the server.");
  }
}

document.getElementById("cancel-btn").addEventListener("click", resetForm);
