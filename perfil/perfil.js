document.addEventListener("DOMContentLoaded", () => {
  const editarBtn = document.getElementById("editarPerfil");
  const modal = document.getElementById("modalEditar");
  const cancelarBtn = document.getElementById("cancelar");
  const formEditar = document.getElementById("formEditar");

  const nombrePerfil = document.getElementById("nombrePerfil");
  const rolPerfil = document.getElementById("rolPerfil");
  const correoPerfil = document.getElementById("correoPerfil");
  const telefonoPerfil = document.getElementById("telefonoPerfil");
  const ubicacionPerfil = document.getElementById("ubicacionPerfil");

  const inputNombre = document.getElementById("inputNombre");
  const inputRol = document.getElementById("inputRol");
  const inputCorreo = document.getElementById("inputCorreo");
  const inputTelefono = document.getElementById("inputTelefono");
  const inputUbicacion = document.getElementById("inputUbicacion");

  // Abrir modal
  editarBtn.addEventListener("click", () => {
    inputNombre.value = nombrePerfil.textContent;
    inputRol.value = rolPerfil.textContent;
    inputCorreo.value = correoPerfil.textContent;
    inputTelefono.value = telefonoPerfil.textContent;
    inputUbicacion.value = ubicacionPerfil.textContent;
    modal.classList.remove("hidden");
  });

  // Cerrar modal
  cancelarBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  // Guardar cambios
  formEditar.addEventListener("submit", (e) => {
    e.preventDefault();
    nombrePerfil.textContent = inputNombre.value;
    rolPerfil.textContent = inputRol.value;
    correoPerfil.textContent = inputCorreo.value;
    telefonoPerfil.textContent = inputTelefono.value;
    ubicacionPerfil.textContent = inputUbicacion.value;
    modal.classList.add("hidden");
  });
});
