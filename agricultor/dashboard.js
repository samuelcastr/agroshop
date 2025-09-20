$(document).ready(function () {

    // --- Lógica del menú lateral (Sidebar) ---
    const sidebar = $('#sidebar');
    const openBtn = $('#open-sidebar');
    const closeBtn = $('#close-sidebar');

    // Abrir el sidebar y ocultar el botón
    openBtn.click(function () {
        sidebar.removeClass('-translate-x-full');
        openBtn.hide();
    });

    // Cerrar el sidebar y mostrar el botón
    closeBtn.click(function () {
        sidebar.addClass('-translate-x-full');
        openBtn.show();
    });

    // Cerrar al hacer clic fuera del sidebar
    $(document).click(function (e) {
        if (!$(e.target).closest('#sidebar, #open-sidebar').length) {
            if (!sidebar.hasClass('-translate-x-full')) {
                sidebar.addClass('-translate-x-full');
                openBtn.show();
            }
        }
    });

    // --- Lógica del carrusel de imágenes ---
    const imagenes = [

    ];
    let indice = 0;

    function actualizarImagen() {
        if (imagenes.length === 0) {
            $("#imagen-cultivo").attr("src", "https://via.placeholder.com/400x250?text=No+hay+imágenes");
            return;
        }
        $("#imagen-cultivo").fadeOut(300, function () {
            $(this).attr("src", imagenes[indice]).fadeIn(300);
        });
    }

    $("#anterior").click(function () {
        if (imagenes.length > 0) {
            indice = (indice - 1 + imagenes.length) % imagenes.length;
            actualizarImagen();
        }
    });

    $("#siguiente").click(function () {
        if (imagenes.length > 0) {
            indice = (indice + 1) % imagenes.length;
            actualizarImagen();
        }
    });

    // --- Lógica de validación del formulario en tiempo real ---
    $("#nombre-cultivo").on("keyup", function () {
        validarCampo($(this), $("#aviso-cultivo"));
    });

    $("#fecha-siembra").on("change", function () {
        validarCampo($(this), $("#aviso-fecha"));
    });

    $("#area-cultivo").on("keyup", function () {
        validarNumero($(this), $("#aviso-area"), 0);
    });

    $("#temperatura").on("keyup", function () {
        validarNumero($(this), $("#aviso-temperatura"), -50, 60);
    });

    function validarCampo($campo, $aviso) {
        const valor = $campo.val().trim();
        if (valor === "") {
            $aviso.removeClass("hidden");
            $campo.css("border-color", "red");
            return false;
        } else {
            $aviso.addClass("hidden");
            $campo.css("border-color", "#10B981");
            return true;
        }
    }

    function validarNumero($campo, $aviso, min = null, max = null) {
        const valor = parseFloat($campo.val());
        if (isNaN(valor) || (min !== null && valor < min) || (max !== null && valor > max)) {
            $aviso.removeClass("hidden");
            $campo.css("border-color", "red");
            return false;
        } else {
            $aviso.addClass("hidden");
            $campo.css("border-color", "#10B981");
            return true;
        }
    }

    // --- Manejo del formulario y LocalStorage ---
    if (!localStorage.getItem('siembras')) {
        localStorage.setItem('siembras', JSON.stringify([]));
    }

    cargarSiembras();

    $("#form-siembra").on("submit", function (e) {
        e.preventDefault();

        let esValido = true;
        esValido &= validarCampo($("#nombre-cultivo"), $("#aviso-cultivo"));
        esValido &= validarCampo($("#fecha-siembra"), $("#aviso-fecha"));
        esValido &= validarNumero($("#area-cultivo"), $("#aviso-area"), 0);
        esValido &= validarNumero($("#temperatura"), $("#aviso-temperatura"), -50, 60);

        if (!esValido) {
            alert("Por favor, corrige los errores en el formulario.");
            return;
        }
        
        const imagenFile = $("#imagen-siembra")[0].files[0];

        const siembra = {
            id: Date.now(),
            nombre: $("#nombre-cultivo").val().trim(),
            fecha: $("#fecha-siembra").val(),
            area: parseFloat($("#area-cultivo").val()),
            temperatura: parseFloat($("#temperatura").val()),
            suelo: $("#tipo-suelo").val(),
            variedad: $("#variedad").val().trim() || "No especificada"
        };
        
        let siembras = JSON.parse(localStorage.getItem('siembras'));
        siembras.push(siembra);
        localStorage.setItem('siembras', JSON.stringify(siembras));

        $("#form-siembra")[0].reset();
        $("input, select").css("border-color", "");

        // Procesar la imagen si existe
        if (imagenFile) {
            const reader = new FileReader();
            reader.onload = function (e) {
                imagenes.push(e.target.result);
                if (imagenes.length === 1) {
                    indice = 0;
                }
                actualizarImagen();
            };
            reader.readAsDataURL(imagenFile);
        }

        cargarSiembras();
        alert("¡Siembra registrada exitosamente!");
    });

    function cargarSiembras() {
        const siembras = JSON.parse(localStorage.getItem('siembras'));
        const $tbody = $("#tabla-siembras");
        const $noData = $("#no-data");
        const $listaCultivos = $("#lista-cultivos");
        const $contenedorBarras = $(".mt-6.space-y-3.max-w-md.mx-auto");

        $tbody.empty();
        $listaCultivos.empty();
        $contenedorBarras.empty();

        const datosCultivos = {};
        let areaTotal = 0;
        const nombresUnicosCultivos = new Set();
        
        if (siembras.length === 0) {
            $noData.removeClass("hidden");
            $listaCultivos.append('<li class="p-3 text-gray-500">No hay cultivos registrados.</li>');
            $contenedorBarras.append('<p class="text-center text-gray-500">Registra una siembra para ver las estadísticas.</p>');
        } else {
            $noData.addClass("hidden");
            
            siembras.forEach(siembra => {
                const nombre = siembra.nombre;
                const area = siembra.area;
                
                if (datosCultivos[nombre]) {
                    datosCultivos[nombre] += area;
                } else {
                    datosCultivos[nombre] = area;
                }
                areaTotal += area;

                const fila = `
                    <tr class="hover:bg-gray-50 transition-colors">
                        <td class="border border-gray-200 px-4 py-2">${siembra.nombre}</td>
                        <td class="border border-gray-200 px-4 py-2">${siembra.fecha}</td>
                        <td class="border border-gray-200 px-4 py-2">${siembra.area} ha</td>
                        <td class="border border-gray-200 px-4 py-2">${siembra.temperatura}°C</td>
                        <td class="border border-gray-200 px-4 py-2">${siembra.suelo || 'No especificado'}</td>
                        <td class="border border-gray-200 px-4 py-2">${siembra.variedad}</td>
                        <td class="border border-gray-200 px-4 py-2 text-center">
                            <button onclick="eliminarSiembra(${siembra.id})" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">
                                🗑️ Eliminar
                            </button>
                        </td>
                    </tr>
                `;
                $tbody.append(fila);
                nombresUnicosCultivos.add(siembra.nombre);
            });
            
            nombresUnicosCultivos.forEach(nombreCultivo => {
                const listItem = `<li class="p-3 bg-white border rounded-lg cursor-pointer transition-colors hover:shadow-md">${nombreCultivo}</li>`;
                $listaCultivos.append(listItem);
            });

            // Actualizar dinámicamente las barras de estadísticas
            for (const cultivo in datosCultivos) {
                const areaCultivo = datosCultivos[cultivo];
                const porcentaje = (areaCultivo / areaTotal) * 100;
                const color = getColor(cultivo);

                const barraHTML = `
                    <div class="flex items-center">
                        <span class="w-20 text-sm text-gray-600">${cultivo}:</span>
                        <div class="flex-1 bg-gray-200 rounded-full h-6 ml-2">
                            <div class="${color} h-6 w-0 rounded-full transition-all duration-1000" data-ancho="${porcentaje}%"></div>
                        </div>
                    </div>
                `;
                $contenedorBarras.append(barraHTML);
            }
        }
        animarBarras();
    }

    // --- Funciones auxiliares ---
    function getColor(cultivo) {
        const colores = {
            'Maíz': 'bg-yellow-500',
            'Café': 'bg-amber-700',
            'Tomate': 'bg-red-500',
            'Fresa': 'bg-rose-500',
            'Hortalizas': 'bg-green-500'
        };
        return colores[cultivo] || 'bg-blue-500';
    }

    function animarBarras() {
        $(".mt-6.space-y-3.max-w-md.mx-auto div[data-ancho]").each(function () {
            const ancho = $(this).attr("data-ancho");
            $(this).animate({ width: ancho }, 1000);
        });
    }

    // --- Lógica de otros botones y funciones globales ---
    $("#ver-estadisticas").click(function () {
        animarBarras();
    });

    window.eliminarSiembra = function(id) {
        if (confirm("¿Estás seguro de que quieres eliminar esta siembra?")) {
            let siembras = JSON.parse(localStorage.getItem('siembras'));
            siembras = siembras.filter(siembra => siembra.id !== id);
            localStorage.setItem('siembras', JSON.stringify(siembras));
            cargarSiembras();
            alert("Siembra eliminada exitosamente.");
        }
    };

    $("#toggle-clima").click(function () {
        $("#datos-clima").slideToggle(300);
    });

    // Mensaje de bienvenida animado
    $("#mensaje-bienvenida").css("color", "#047857").slideUp(800).slideDown(800);
});