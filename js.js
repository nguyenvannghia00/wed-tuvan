// Functionality for Navbar background change on scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.classList.add('bg-dark');
    } else {
      navbar.classList.remove('bg-dark');
    }
  });
}

// Functionality for Parallax effect on hero section
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < hero.offsetHeight) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      hero.style.opacity = 1 - (scrolled / hero.offsetHeight) * 0.5;
    }
  });
}

// Functionality for Intersection Observer for scroll animations (Fade-in-up)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll(
    '.col-md-6, .col-lg-3, .col-lg-4, .project-card, .col-sm-6'
  );

  animateElements.forEach((el, index) => {
    el.style.opacity = '0'; // Initial opacity set in JS for smooth transition
    el.style.transform = 'translateY(30px)'; // Initial position
    setTimeout(() => {
      observer.observe(el);
    }, index * 50); // Stagger start for a nicer effect
  });
});

// Functionality to Animate progress circles when in view
const animateCircles = () => {
  const circles = document.querySelectorAll('.progress-circle');
  const statsSection = document.querySelector('.stats');

  if (!statsSection || circles.length === 0) return;

  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        circles.forEach(circle => {
          circle.style.transition = 'stroke-dashoffset 1.5s ease';
          circle.style.strokeDashoffset = '0';
        });
        circleObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  circleObserver.observe(statsSection);
};
animateCircles();

// Functionality for Button ripple effect (for all buttons)
const buttons = document.querySelectorAll('.btn, button');
buttons.forEach(button => {
  button.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add('ripple');

    // Apply ripple styles dynamically
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple-effect 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add keyframes for ripple effect
const style = document.createElement('style');
style.textContent = `
@keyframes ripple-effect {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);

console.log('✅ Sandbox API (Advanced Interactions) Loaded!');
const express = require("express");
const app = express();
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "123456") {
    return res.json({
      status: "success",
      message: "Đăng nhập thành công!",
      token: "token_abc123"
    });
  }

  res.json({
    status: "error",
    message: "Sai tài khoản hoặc mật khẩu!"
  });
});

app.listen(3000, () => console.log("Server chạy tại port 3000"));

