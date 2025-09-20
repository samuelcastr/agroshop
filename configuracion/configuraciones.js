document.addEventListener("DOMContentLoaded", () => {
  const body = document.getElementById("body");
  const fontSizeSelector = document.getElementById("font-size");
  const toggleThemeBtn = document.getElementById("toggle-theme");

  // --- Cargar configuraciones guardadas ---
  const savedTheme = localStorage.getItem("theme");
  const savedFontSize = localStorage.getItem("fontSize");

  if (savedFontSize) {
    body.style.fontSize = savedFontSize;
    fontSizeSelector.value = savedFontSize;
  }

  if (savedTheme === "dark") {
    body.classList.add("bg-gray-900", "text-white");
    body.classList.remove("bg-gray-100", "text-gray-900");
    toggleThemeBtn.textContent = "🌙 Cambiar a Modo Claro";
  }

  // --- Cambio de tamaño de letra ---
  fontSizeSelector.addEventListener("change", () => {
    const value = fontSizeSelector.value;
    body.style.fontSize = value;
    localStorage.setItem("fontSize", value);
  });

  // --- Cambio de tema (oscuro / claro) ---
  toggleThemeBtn.addEventListener("click", () => {
    if (body.classList.contains("bg-gray-900")) {
      // Cambiar a claro
      body.classList.add("bg-gray-100", "text-gray-900");
      body.classList.remove("bg-gray-900", "text-white");
      toggleThemeBtn.textContent = "🌞 Cambiar a Modo Oscuro";
      localStorage.setItem("theme", "light");
    } else {
      // Cambiar a oscuro
      body.classList.add("bg-gray-900", "text-white");
      body.classList.remove("bg-gray-100", "text-gray-900");
      toggleThemeBtn.textContent = "🌙 Cambiar a Modo Claro";
      localStorage.setItem("theme", "dark");
    }
  });
});
