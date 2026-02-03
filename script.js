const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progress = document.getElementById('progress');

let currentSlide = 0;

function updatePresentation() {
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });

    const totalSlides = slides.length;
    const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
    progress.style.width = `${progressPercent}%`;

    prevBtn.disabled = currentSlide === 0;
    nextBtn.innerText = currentSlide === totalSlides - 1 ? "Concluir" : "Próximo";
}

nextBtn.addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
        updatePresentation();
    } else {
        alert("Treinamento NR-33 finalizado com sucesso. Segurança em primeiro lugar!");
    }
});

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        updatePresentation();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
});

updatePresentation();