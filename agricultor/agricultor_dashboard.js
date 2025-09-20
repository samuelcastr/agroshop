    $(document).ready(function () {

      // 7. Mensaje de bienvenida animado
      $("#mensaje-bienvenida").css("color", "#047857").slideUp(800).slideDown(800);

      
    });
    $(document).ready(function () {
    const sidebar = $('#sidebar');
    const openBtn = $('#open-sidebar');

    // Abrir el sidebar al hacer clic en el título "Agricultor"
    openBtn.click(function () {
        sidebar.removeClass('-translate-x-full');
        openBtn.hide(); // Oculta el botón cuando el menú está abierto
    });

    // Cerrar el sidebar
    $('#close-sidebar').click(function () {
        sidebar.addClass('-translate-x-full');
        openBtn.show(); // Muestra el botón cuando el menú se cierra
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
});
