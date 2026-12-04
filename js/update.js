
// Member 4: Update feature

// Start editing an existing student
function startEdit(id) {
    const student = students.find(s => Number(s.id) === Number(id));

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
}

// Update student information
async function updateStudent(id, data) {
    try {
        const result = await apiRequest("update.php", "PUT", {
            id: Number(id),
            name: data.name.trim(),
            course: data.course.trim(),
            year_level: Number(data.year_level)
        });

        if (!result.success) {
            alert(result.message || "Failed to update student.");
            return false;
        }

        alert("Student updated successfully!");
        resetUpdateForm();
        renderTable();

        return true;
    } catch (error) {
        console.error("Update error:", error);
        alert("Unable to update student. Please try again.");
        return false;
    }
}

// Reset form
function resetUpdateForm() {
    document.getElementById("student-form").reset();
    document.getElementById("student-id").value = "";
    document.getElementById("save-btn").textContent = "Add Student";
    document.getElementById("cancel-btn").hidden = true;
}

// Cancel editing
document.getElementById("cancel-btn").addEventListener("click", resetUpdateForm);
