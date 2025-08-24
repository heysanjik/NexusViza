document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".header_content ul");

  if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
      menu.classList.toggle("active");
    });
  } else {
    console.log("Elementlar topilmadi!");
  }
});

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  const content = document.getElementById("content");

  // 2000 millisekund = 2 soniya kutish
  setTimeout(function () {
    loader.style.display = "none";
    content.style.display = "block";
  }, 2000);
});

// Header swiper
const swiper = new Swiper(".swiper", {
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

// Popular section swiper
const popularSwiper = new Swiper(".popular-swiper", {
  loop: true,
  navigation: {
    nextEl: ".popular-next",
    prevEl: ".popular-prev",
  },
  pagination: {
    el: ".popular-pagination",
    clickable: true,
  },
});

// Slideshow for adventure section
let slideIndex = 0;
showSlides();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName("slides");
  let dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
  setTimeout(showSlides, 4000); // Change image every 4 seconds
}
document.querySelector(
  ".copyright p"
).innerHTML = `© NexusViza Turistik Agentligi MChJ, ${new Date().getFullYear()}. Barcha huquqlar himoyalangan.`;
