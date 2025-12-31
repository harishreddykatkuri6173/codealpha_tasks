function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

/* Profile Image Preview */
function openImagePreview() {
  document.getElementById("imagePreview").style.display = "block";
}
function closeImagePreview() {
  document.getElementById("imagePreview").style.display = "none";
}

/* Resume Preview */
function openResume() {
  document.getElementById("resumePreview").style.display = "block";
}
function closeResume() {
  document.getElementById("resumePreview").style.display = "none";
}

/* Resume Download */
function toggleDownload() {
  document.getElementById("downloadBox").classList.toggle("d-none");
}

/* Project Filter */
function filterProjects(type, btn) {
  document.querySelectorAll(".project-card").forEach(card => {
    card.style.display =
      type === "all" || card.classList.contains(type) ? "block" : "none";
  });

  document.querySelectorAll("#projects button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}
