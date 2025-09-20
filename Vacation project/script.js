const track = document.querySelector(".carousel-track");
const slides = Array.from(track.children);
const nextButton = document.querySelector(".arrow-right");
const prevButton = document.querySelector(".arrow-left");
const indicators = document.querySelectorAll(".indicator");

let currentIndex = 0;
let autoSlide;

// Show specific slide
function showSlide(index) {
  const slideWidth = slides[0].getBoundingClientRect().width;
  track.style.transform = `translateX(-${slideWidth * index}px)`;
  indicators.forEach((dot, i) => dot.classList.toggle("active", i === index));
  currentIndex = index;
}

// Navigation
function nextSlide() {
  showSlide((currentIndex + 1) % slides.length);
}
function prevSlide() {
  showSlide((currentIndex - 1 + slides.length) % slides.length);
}

// Indicators
indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
    resetAutoSlide();
  });
});

// Buttons
nextButton.addEventListener("click", () => {
  nextSlide();
  resetAutoSlide();
});
prevButton.addEventListener("click", () => {
  prevSlide();
  resetAutoSlide();
});

// Auto Slide
function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 5000);
}
function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

// Resize handling
window.addEventListener("resize", () => showSlide(currentIndex));

// Init
showSlide(0);
startAutoSlide();
