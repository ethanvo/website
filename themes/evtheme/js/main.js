/* ==============================================================
   DARK/LIGHT MODE — AUTO + MANUAL TOGGLE
============================================================== */

(function() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggle");

    // Detect saved preference
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {
        root.setAttribute("data-theme", savedTheme);
    } else {
        // Auto-detect system preference
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.setAttribute("data-theme", prefersDark ? "dark" : "light");
    }

    // Update icon appearance
    function updateToggleIcon() {
        const currentTheme = root.getAttribute("data-theme");
        toggleBtn.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    }

    updateToggleIcon();

    // Toggle manually
    toggleBtn.addEventListener("click", () => {
        const newTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
        updateToggleIcon();
    });
})();

