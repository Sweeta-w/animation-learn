let slideInd = 1;
const slider = document.getElementById("slider");
const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");
showImages(2);
// console.log(slides.length);

function otherSlide(n) {
  showImages(slideInd += n);
}
function currentSlide(n) {
  showImages(slideInd = n);
}
function showImages(n) {
  // slides[n].style.display = "block";
  // dots[n].classList.add("active");
  if (n > slides.length) {
    slideInd = 1;
  }
  if (n<1) {
    slideInd = slides.length;
  }
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    dots[i].classList.remove("active");
  }
  
  slides[slideInd - 1].style.display = "block";
  dots[slideInd - 1].classList.add("active");
  // console.log(n);

}
