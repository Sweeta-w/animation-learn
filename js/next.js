const slider = document.getElementById("slider");

const slides = document.querySelectorAll(".slide");

let currentIndex = 0;
function showSlide(index) {
  if (index >= slides.length) {
    currentIndex = 0;
  }
  else if (index < 0) {
    currentIndex = slides.length - 1;
  }
  else {
    currentIndex = index;
  }

  slider.style.transform =
    `translateX(-${currentIndex * 100}%)`;
}
document.getElementById("next")
.addEventListener("click", () => {
  showSlide(currentIndex + 1);
});

document.getElementById("prev")
.addEventListener("click", () => {
  showSlide(currentIndex - 1);
});