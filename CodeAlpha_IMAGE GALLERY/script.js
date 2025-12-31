let images = [];
let currentIndex = 0;
let slideshow;

function openViewer(img) {
  images = Array.from(document.querySelectorAll(".gallery-item img"))
    .filter(i => i.parentElement.style.display !== "none");
  currentIndex = images.indexOf(img);
  document.getElementById("viewer").style.display = "flex";
  showImage();
}

function closeViewer() {
  document.getElementById("viewer").style.display = "none";
  clearInterval(slideshow);
}

function showImage() {
  document.getElementById("viewerImage").src = images[currentIndex].src;
  document.getElementById("counter").innerText =
    `${currentIndex + 1} / ${images.length}`;
}

function changeImage(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  showImage();
}

function toggleSlideshow() {
  if (slideshow) {
    clearInterval(slideshow);
    slideshow = null;
  } else {
    slideshow = setInterval(() => changeImage(1), 2500);
  }
}

function filterCategory(category, btn) {
  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.style.display =
      category === "all" || item.classList.contains(category)
        ? "block" : "none";
  });
}

function toggleTheme() {
  document.documentElement.dataset.theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
}

/* Search */
document.getElementById("searchInput").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();
  document.querySelectorAll(".gallery-item").forEach(item => {
    item.style.display =
      item.dataset.title.toLowerCase().includes(value) ? "block" : "none";
  });
});
