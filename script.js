// Alternar tema claro/escuro com localStorage
(function () {
  const body = document.body;
  const toggleButton = document.getElementById("theme-toggle");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
  }

  if (toggleButton) {
    toggleButton.added = true;
    toggleButton.addEventListener("click", function () {
      body.classList.toggle("dark");
      const isDark = body.classList.contains("dark");
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  // Ano automático no footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    const year = new Date().getFullYear();
    yearSpan.textContent = year;
  }
})();
