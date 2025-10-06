//video scrolling
const carouselInner = document.querySelector(".carousel-inner");
const items = document.querySelectorAll(".carousel-item");
const totalItems = items.length;

let index = 0;

document.querySelector(".next").addEventListener("click", () => {
  index = (index + 1) % totalItems;
  updateCarousel();
});

document.querySelector(".prev").addEventListener("click", () => {
  index = (index - 1 + totalItems) % totalItems;
  updateCarousel();
});

function updateCarousel() {
  carouselInner.style.transform = `translateX(-${index * 100}%)`;
}
