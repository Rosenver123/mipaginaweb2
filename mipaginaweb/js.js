const slides = document.querySelectorAll('.slide');
const slidesContainer = document.querySelector('.slides');
let index = 0;

function nextSlide() {
    index = (index + 1) % slides.length;
    slidesContainer.style.transform = `translateX(-${index * 100}%)`;
}

// Cambiar de slide cada 3 segundos
setInterval(nextSlide, 3000);
