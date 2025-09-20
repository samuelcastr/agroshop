document.addEventListener("DOMContentLoaded", () => {
  const btnLogin = document.getElementById("btn-login");
  const btnRegister = document.getElementById("btn-register");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const loginRole = document.getElementById("login-role");
  const registerRole = document.getElementById("register-role");

  // Cambiar entre formularios
  btnLogin.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    btnLogin.classList.add("bg-green-700", "text-white");
    btnLogin.classList.remove("bg-gray-200");
    btnRegister.classList.add("bg-gray-200");
    btnRegister.classList.remove("bg-green-700", "text-white");
  });

  btnRegister.addEventListener("click", () => {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    btnRegister.classList.add("bg-green-700", "text-white");
    btnRegister.classList.remove("bg-gray-200");
    btnLogin.classList.add("bg-gray-200");
    btnLogin.classList.remove("bg-green-700", "text-white");
  });

  // Validación de login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector("input[type=email]").value.trim();
    const password = loginForm.querySelector("input[type=password]").value.trim();
    const role = loginRole.value;

    if (!email || !password || !role) {
      alert("⚠️ Por favor completa todos los campos y selecciona un rol.");
      return;
    }

    if (!validateEmail(email)) {
      alert("❌ Correo electrónico inválido.");
      return;
    }

    let mensajeRol = "";
    let redireccion = "";

    if (role === 'admin') {
      mensajeRol = 'Administrador';
      redireccion = "../admin/admin_dashboard.html";
    } else if (role === 'agricultor') {
      mensajeRol = 'Agricultor';
      redireccion = "../agricultor/agricultor_dashboard.html";
    } else {
      mensajeRol = 'Comprador';
      redireccion = "../dashboard/dashboard.html";
    }

    alert(`✅ Bienvenido, ${mensajeRol} 👋`);
    window.location.href = redireccion;
  });

  // Validación de registro
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = registerForm.querySelectorAll("input");
    const fullName = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const password = inputs[2].value.trim();
    const confirm = inputs[3].value.trim();
    const role = registerRole.value;

    if (!fullName || !email || !password || !confirm || !role) {
      alert("⚠️ Completa todos los campos y selecciona un rol.");
      return;
    }

    if (!validateEmail(email)) {
      alert("❌ Correo electrónico inválido.");
      return;
    }

    if (password !== confirm) {
      alert("❌ Las contraseñas no coinciden.");
      return;
    }

    let mensajeRegistro = "";
    if (role === 'admin') {
      mensajeRegistro = 'Administrador';
    } else if (role === 'agricultor') {
      mensajeRegistro = 'Agricultor';
    } else {
      mensajeRegistro = 'Comprador';
    }

    alert(`✅ Registro exitoso como ${mensajeRegistro} 🎉`);

    // Redirigir según el rol registrado
    let redireccion = "";

    if (role === 'admin') {
      redireccion = "../admin/admin_dashboard.html";
    } else if (role === 'agricultor') {
      redireccion = "../agricultor/agricultor_dashboard.html";
    } else {
      redireccion = "../dashboard/dashboard.html";
    }

    window.location.href = redireccion;
  });

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
});
