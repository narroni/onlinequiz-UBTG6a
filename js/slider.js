const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevButton = document.getElementById("slidePrev");
const nextButton = document.getElementById("slideNext");

let currentSlide = 0;
let timer;

function showSlide(number) {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
  }
  slides[number].classList.add("active");
  dots[number].classList.add("active");
  currentSlide = number;
}

function nextSlide() {
  let number = currentSlide + 1;
  if (number >= slides.length) {
    number = 0;
  }
  showSlide(number);
}

function previousSlide() {
  let number = currentSlide - 1;
  if (number < 0) {
    number = slides.length - 1;
  }
  showSlide(number);
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 5000);
}

nextButton.addEventListener("click", function () {
  nextSlide();
  startTimer();
});

prevButton.addEventListener("click", function () {
  previousSlide();
  startTimer();
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    showSlide(i);
    startTimer();
  });
}

startTimer();
