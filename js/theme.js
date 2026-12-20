
/* =========================================
   CODE CRAFT BD — THEME SWITCHER
========================================= */

(() => {
    const html = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) return;

    const symbol = themeToggle.querySelector(".theme-symbol");
    const label = themeToggle.querySelector(".theme-label");

    const savedTheme = localStorage.getItem("codecraft-theme");
    const initialTheme = savedTheme || html.dataset.theme || "dark";

    function applyTheme(theme) {
        html.dataset.theme = theme;

        if (symbol) {
            symbol.textContent = theme === "dark" ? "☼" : "☾";
        }

        if (label) {
            label.textContent = theme === "dark"
                ? "Light mode"
                : "Dark mode";
        }

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        );
    }

    applyTheme(initialTheme);

    themeToggle.addEventListener("click", () => {
        const newTheme =
            html.dataset.theme === "dark" ? "light" : "dark";

        localStorage.setItem("codecraft-theme", newTheme);
        applyTheme(newTheme);
    });
})();
