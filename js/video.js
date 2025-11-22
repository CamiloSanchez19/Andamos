document.addEventListener("DOMContentLoaded", function () {
    const carouselSlide = document.getElementById("carouselSlide");
    const prevBtn = document.querySelector('.my-carousel-btn.my-prev');
    const nextBtn = document.querySelector('.my-carousel-btn.my-next');
    let carouselItems = document.querySelectorAll('.my-carousel-item');
    let currentIndex = 0;

    function updateCarousel() {
        const slideWidth = carouselItems[0].clientWidth;
        carouselSlide.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < carouselItems.length - 1) {
            currentIndex++;
            updateCarousel();
        }
    });

    window.addEventListener('resize', updateCarousel);

    // Función para agregar videos de YouTube al carrusel
    function addYouTubeVideo(videoId, title) {
        const videoFrame = document.createElement("iframe");
        videoFrame.src = `https://www.youtube.com/embed/${videoId}`;
        videoFrame.setAttribute("allowfullscreen", "");
        videoFrame.setAttribute("frameborder", "0");
        videoFrame.setAttribute("width", "100%");
        videoFrame.setAttribute("height", "315");

        const carouselItem = document.createElement("div");
        carouselItem.classList.add("my-carousel-item");
        const videoTitle = document.createElement("h3");
        videoTitle.textContent = title;

        carouselItem.appendChild(videoTitle);
        carouselItem.appendChild(videoFrame);
        carouselSlide.appendChild(carouselItem);

        carouselItems = document.querySelectorAll('.my-carousel-item'); // Actualizar la lista de items
    }

    // Agregar los videos al carrusel
    addYouTubeVideo("zn3btdzyIG0", "Videodiario 1 “Acercamiento de nuestras nuevas integrantes a la comunidad”");
    addYouTubeVideo("5heEprNDCMM", "Videodiario 2 “Acercamiento a las actividades de la Casa de la Memoria”");
    addYouTubeVideo("sRLOCryODL8", "Videodiario 3 “Conociendo los espacios y algunas víctimas”");

    // Actualizar el carrusel al inicio
    updateCarousel();
});



