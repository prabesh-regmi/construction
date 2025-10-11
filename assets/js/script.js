document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  // Count up animation
  const counters = document.querySelectorAll(".counter");
  const speed = 100; // smaller = faster

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Background Slideshow
  const hero = document.getElementById("hero");
  const images = [
    "assets/images/building.png",
    "assets/images/building.png",
    "assets/images/building.png",
  ];
  let index = 0;

  function changeBackground() {
    hero.style.backgroundImage = `linear-gradient(rgba(0,33,91,0.7), rgba(0,33,91,0.7)), url(${images[index]})`;
    index = (index + 1) % images.length;
  }
  changeBackground();
  setInterval(changeBackground, 5000); // change every 5s

  counters.forEach((counter) => {
    const animate = () => {
      const value = +counter.getAttribute("data-target");
      const data = +counter.innerText;

      const increment = Math.ceil(value / speed);

      if (data < value) {
        counter.innerText = data + increment;
        setTimeout(animate, 20);
      } else {
        counter.innerText = value;
      }
    };
    animate();
  });
});

document.getElementById(
  "copyright"
).innerHTML = `© LEITARIA FLOR DO TERREIRINHO All rights reserved Copyrights
        ${new Date().getFullYear()}`;
// Modal functionality
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");
const gridItems = document.querySelectorAll(".group");

// Open modal on image click
gridItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    const title = item.querySelector("h3");

    if (img) {
      modalImage.src = img.src;
      modalImage.alt = img.alt;
    }
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
});

// Close modal
const closeModalFunction = () => {
  modal.classList.add("hidden");
  document.body.style.overflow = "auto";
};

closeModal.addEventListener("click", closeModalFunction);
// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModalFunction();
  }
});
let currentSlide = 0;
const totalSlides = 3;
const carousel = document.getElementById("testimonialCarousel");
const dots = document.querySelectorAll(".carousel-dot");

function updateCarousel() {
  carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Update dots
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      dot.classList.remove("bg-gray-300");
      dot.classList.add("bg-brandBlue");
    } else {
      dot.classList.remove("bg-brandBlue");
      dot.classList.add("bg-gray-300");
    }
  });
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateCarousel();
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
}

// Auto-advance carousel every 5 seconds
setInterval(nextSlide, 5000);

// Touch/swipe support for mobile
let startX = 0;
let endX = 0;

carousel.addEventListener("touchstart", (e) => {
  startX = e.changedTouches[0].screenX;
});

carousel.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  if (startX - endX > 50) {
    // Swipe left - next slide
    nextSlide();
  } else if (endX - startX > 50) {
    // Swipe right - previous slide
    currentSlide = currentSlide === 0 ? totalSlides - 1 : currentSlide - 1;
    updateCarousel();
  }
}
