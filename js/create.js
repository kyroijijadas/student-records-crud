// Member 2 - Create feature
const studentForm = document.getElementById("student-form");

function resetForm() {
  studentForm.reset();
  document.getElementById("student-id").value = "";
  document.getElementById("save-btn").textContent = "Add Student";
  document.getElementById("cancel-btn").hidden = true;
}

async function addStudent(student) {
  const result = await apiRequest("create.php", "POST", student);
  if (!result.success) {
    alert(result.message);
    return;
  }
  resetForm();
  renderTable(); // galing kay Member 3
}

studentForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    course: document.getElementById("course").value.trim(),
    year_level: Number(document.getElementById("year").value),
  };

  // Client-side validation
  if (!data.name || !data.course || data.year_level < 1 || data.year_level > 5) {
    alert("Please fill in all fields. Year level must be 1-5.");
    return;
  }

  const id = document.getElementById("student-id").value;
  if (id) {
    updateStudent(id, data); // galing kay Member 4
  } else {
    addStudent(data);
  }
});