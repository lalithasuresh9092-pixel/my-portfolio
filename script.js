
const slides = document.querySelectorAll(".certificate-slide");
const previousButton = document.getElementById("prevCertificate");
const nextButton = document.getElementById("nextCertificate");
const counter = document.getElementById("certificateCounter");

let currentIndex = 0;

function showCertificate(index) {
    if (slides.length === 0) return;

    slides[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");

    if (counter) {
        counter.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
}

if (slides.length > 0) {
    slides[0].classList.add("active");

    if (counter) {
        counter.textContent = `1 / ${slides.length}`;
    }
}

if (previousButton) {
    previousButton.addEventListener("click", () => {
        showCertificate(currentIndex - 1);
    });
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showCertificate(currentIndex + 1);
    });
}
