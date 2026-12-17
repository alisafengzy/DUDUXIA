const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".dot"));
const prev = document.querySelector(".slide-prev");
const next = document.querySelector(".slide-next");
const progressLine = document.querySelector(".hero-bottom-line");
let currentSlide = 0;
let carouselTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  progressLine.style.transform = "translateX(" + (currentSlide * 100) + "%)";
}

function startCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => showSlide(currentSlide + 1), 5500);
}

prev.addEventListener("click", () => { showSlide(currentSlide - 1); startCarousel(); });
next.addEventListener("click", () => { showSlide(currentSlide + 1); startCarousel(); });
dots.forEach((dot, index) => dot.addEventListener("click", () => { showSlide(index); startCarousel(); }));
startCarousel();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", opened);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
