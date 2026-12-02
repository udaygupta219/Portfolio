
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☾" : "☀";

    localStorage.setItem("portfolioTheme", isLight ? "light" : "dark");
});

// Load Saved Theme
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

// Dynamic Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
