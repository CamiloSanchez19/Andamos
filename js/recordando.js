/*
  recordando.js
  Funcionalidad: al hacer clic en una imagen de la galería, abrir un modal
  con la imagen ampliada. Cerrar el modal al hacer clic en la 'X' o fuera
  del contenido.
*/

document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos del DOM
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.getElementsByClassName("close")[0];

    // Para cada imagen en la galería, añadimos el listener para abrir el modal
    document.querySelectorAll('.gallery img').forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block"; // mostrar modal
            modalImg.src = this.src; // cargar la imagen seleccionada
        });
    });

    // Cerrar el modal al hacer clic en el botón de cierre
    closeBtn.addEventListener('click', function() {
        modal.style.display = "none";
    });

    // Cerrar el modal al hacer clic fuera del contenido del modal
    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });
});
