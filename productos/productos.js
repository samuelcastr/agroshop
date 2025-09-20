document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("productoForm");
  const lista = document.getElementById("listaProductos");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Obtener valores del formulario
    const nombre = document.getElementById("nombreProducto").value;
    const tipo = document.getElementById("tipoProducto").value;
    const alerta = document.getElementById("alertaProducto").value;

    // Crear contenedor del producto
    const item = document.createElement("div");
    item.classList.add(
      "bg-white",
      "p-4",
      "rounded-lg",
      "shadow-md",
      "border",
      "border-gray-200"
    );

    // Contenido del producto
    item.innerHTML = `
      <h3 class="text-lg font-semibold text-green-700">${nombre}</h3>
      <p class="text-gray-600">Tipo: ${tipo}</p>
      <p class="text-sm text-red-500 font-bold">⚠️ Alerta: ${alerta}</p>
    `;

    // Agregar producto a la lista
    lista.appendChild(item);

    // Resetear formulario
    form.reset();
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("productoForm");
  const lista = document.getElementById("listaProductos");

  let productos = [];

  // 🔔 Función para mostrar alerta flotante
  function mostrarAlerta(mensaje, tipo = "info") {
    const alerta = document.createElement("div");
    alerta.classList.add(
      "fixed",
      "top-5",
      "right-5",
      "px-4",
      "py-2",
      "rounded-lg",
      "shadow-lg",
      "text-white",
      "font-semibold",
      "z-50",
      "transition",
      "duration-500",
      "ease-in-out"
    );

    // Colores según el tipo
    if (tipo === "success") {
      alerta.classList.add("bg-green-600");
    } else if (tipo === "error") {
      alerta.classList.add("bg-red-600");
    } else {
      alerta.classList.add("bg-blue-600");
    }

    alerta.textContent = mensaje;
    document.body.appendChild(alerta);

    // Desaparecer después de 2s
    setTimeout(() => {
      alerta.classList.add("opacity-0");
      setTimeout(() => alerta.remove(), 500);
    }, 2000);
  }

  // Renderizar productos
  function renderProductos() {
    lista.innerHTML = "";

    productos.forEach((producto, index) => {
      const item = document.createElement("div");
      item.classList.add(
        "bg-white",
        "p-4",
        "rounded-lg",
        "shadow-md",
        "border",
        "border-gray-200",
        "flex",
        "justify-between",
        "items-center"
      );

      item.innerHTML = `
        <div>
          <h3 class="text-lg font-semibold text-green-700">${producto.nombre}</h3>
          <p class="text-gray-600">Tipo: ${producto.tipo}</p>
          <p class="text-sm text-red-500 font-bold">⚠️ Alerta: ${producto.alerta}</p>
          <p class="text-sm font-semibold ${producto.encendido ? "text-green-600" : "text-gray-500"}">
            Estado: ${producto.encendido ? "Encendido ✅" : "Apagado ⛔"}
          </p>
        </div>
        <button 
          class="px-3 py-2 rounded-lg text-white ${producto.encendido ? "bg-red-500" : "bg-green-500"} toggle-btn" 
          data-index="${index}">
          ${producto.encendido ? "Apagar" : "Encender"}
        </button>
      `;

      lista.appendChild(item);
    });

    // Botones encender/apagar
    document.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const index = e.target.dataset.index;
        productos[index].encendido = !productos[index].encendido;

        // Mostrar alerta flotante 🚨
        if (productos[index].encendido) {
          mostrarAlerta(`${productos[index].nombre} se ha ENCENDIDO ✅`, "success");
        } else {
          mostrarAlerta(`${productos[index].nombre} se ha APAGADO ⛔`, "error");
        }

        renderProductos();
      });
    });
  }

  // Evento agregar producto
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombreProducto").value;
    const tipo = document.getElementById("tipoProducto").value;
    const alerta = document.getElementById("alertaProducto").value;

    const nuevoProducto = {
      nombre,
      tipo,
      alerta,
      encendido: false
    };

    productos.push(nuevoProducto);
    renderProductos();

    form.reset();
  });
});
