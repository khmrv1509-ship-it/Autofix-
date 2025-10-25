'use strict';



/**
 * MOBILE NAVBAR TOGGLE
 */

const navbar = document.querySelector("[data-navbar]");
const navToggler = document.querySelector("[data-nav-toggler]");

navToggler.addEventListener("click", function () {
    navbar.classList.toggle("active");
    this.classList.toggle("active");
});


// Подсветка кнопок при наведении
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transition = "all 0.3s";
    btn.style.boxShadow = "0 0 15px rgba(255, 255, 255, 0.7)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.boxShadow = "none";
  });
});

// Подсветка ссылок в навбаре
const navLinks = document.querySelectorAll(".navbar-link");

navLinks.forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.transition = "all 0.3s";
    link.style.color = "var(--international-orange-engineering)";
    link.style.backgroundColor = "var(--white)";
  });

  link.addEventListener("mouseleave", () => {
    link.style.color = "var(--white)";
    link.style.backgroundColor = "transparent";
  });
});

// Кнопка слегка поднимается при наведении
buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "translateY(-5px)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translateY(0)";
  });
});

// Эффект свечения логотипа при клике
const logo = document.querySelector(".logo");

if (logo) {
  logo.addEventListener("click", () => {
    logo.style.transition = "all 0.4s";
    logo.style.textShadow = "0 0 20px rgba(255, 255, 255, 0.9)";
    setTimeout(() => logo.style.textShadow = "none", 500);
  });
}

// Подсветка иконок при наведении
const socialLinks = document.querySelectorAll(".social-link");

socialLinks.forEach(icon => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transition = "all 0.3s";
    icon.style.background = "var(--international-orange-engineering)";
    icon.style.transform = "scale(1.1)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.background = "var(--oxford-blue-3)";
    icon.style.transform = "scale(1)";
  });
});


// Анимированный alert при загрузке
window.addEventListener("load", () => {
  setTimeout(() => {
    alert("Добро пожаловать на сайт!");
  }, 800);
});

// Плавное появление футера при прокрутке
const footer = document.querySelector("footer");
footer.style.opacity = 0; // начальное состояние
let footerVisible = false;

window.addEventListener("scroll", () => {
  const rect = footer.getBoundingClientRect();
  if (!footerVisible && rect.top < window.innerHeight) {
    footerVisible = true;
    footer.style.transition = "opacity 1s ease";
    footer.style.opacity = 1;
  }
});


// Динамический градиентный фон, движущийся за мышью //

const body = document.body;

document.addEventListener("mousemove", e => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  body.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, #ff3b3b, #a7620eff, #ffffff)`;
});

// Подсветка футер ссылок и адреса при наведении
const footerLinks = document.querySelectorAll("[data-hover-anim]");

footerLinks.forEach(el => {
  el.addEventListener("mouseenter", () => {
    el.style.color = "red"; // подсветка
  });

  el.addEventListener("mouseleave", () => {
    el.style.color = ""; // возвращаем исходный цвет
  });
});

