// ================= STAGED INTRO =================
window.addEventListener('load', () => {
  const video = document.querySelector('.hero-media video');
  if (video) {
    video.play().catch(() => {}); // voorkomt autoplay errors
  }

  setTimeout(() => document.body.classList.add('loaded-hero'), 1200);
  setTimeout(() => document.body.classList.add('loaded-video'), 1600);
  setTimeout(() => document.body.classList.add('loaded-navbar'), 2000);

  revealOnScroll(); // FIX: direct trigger bij load
  animateSkills();   // trigger skills bij load
  animateAboutImage(); // trigger about image bij load
});

// ================= HERO SCROLL =================
const heroCenter = document.querySelector('.hero-center');
const navbar = document.getElementById('navbar');
let triggered = false;

window.addEventListener('scroll', () => {
  if (!heroCenter || !navbar) return;

  if (window.scrollY > 40 && !triggered) {
    triggered = true;
    heroCenter.style.opacity = "0";
    navbar.classList.add('active');
  } else if (window.scrollY <= 40 && triggered) {
    triggered = false;
    heroCenter.style.opacity = "1";
    navbar.classList.remove('active');
  }

  // Animaties opnieuw triggeren bij scroll
  revealOnScroll();
  animateSkills();
  animateAboutImage();
});

// ================= REVEAL ON SCROLL =================
const reveals = document.querySelectorAll('.reveal, .vision');

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();

    if (rect.top < windowHeight - 100 && rect.bottom > 0) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

// ================= PTITLE CURSOR =================
const ptitle = document.querySelector('.Ptitle h2');

if (ptitle) {
  ptitle.addEventListener('mousemove', (e) => {
    const rect = ptitle.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ptitle.style.setProperty('--x', x + 'px');
    ptitle.style.setProperty('--y', y + 'px');
  });
}

// ================= ABOUT IMAGE 3D =================
const aboutImage = document.querySelector('.about-image');

function animateAboutImage() {
  if (!aboutImage) return;
  const rect = aboutImage.getBoundingClientRect();
  const windowHeight = window.innerHeight;

  if (rect.top < windowHeight * 0.8 && rect.bottom > 0) {
    aboutImage.classList.add('active');
  } else {
    aboutImage.classList.remove('active');
  }
}

// ================= SKILL BARS =================
const skillFills = document.querySelectorAll('.skill-fill');

function animateSkills() {
  const windowHeight = window.innerHeight;

  skillFills.forEach(fill => {
    const rect = fill.getBoundingClientRect();

    if (rect.top < windowHeight - 50 && rect.bottom > 0) {
      fill.style.width = fill.dataset.width;
    } else {
      fill.style.width = "0%";
    }
  });
}


// ================= HERO PARTICLES =================
function createParticle() {
  if (!heroCenter) return;

  const particle = document.createElement('div');
  particle.classList.add('particle');

  // willekeurige startpositie binnen heroCenter
  const x = Math.random() * heroCenter.offsetWidth;
  const y = Math.random() * heroCenter.offsetHeight;

  particle.style.left = `${x}px`;
  particle.style.top = `${y}px`;

  // willekeurige richting en snelheid
  const dx = (Math.random() - 0.5) * 2; // -1 tot 1
  const dy = (Math.random() - 0.5) * 2;

  heroCenter.appendChild(particle);

  let life = 0;
  const maxLife = 80; // frames

  function move() {
    life++;
    particle.style.transform = `translate(${dx * life}px, ${dy * life}px)`;
    particle.style.opacity = `${1 - life / maxLife}`; // fade out

    if (life < maxLife) {
      requestAnimationFrame(move);
    } else {
      particle.remove();
    }
  }

  move();
}

// automatisch bolletjes laten verschijnen
setInterval(() => {
  createParticle();
}, 200); // elke 200ms een nieuw bolletje
// ================= CURSOR CIRCLE IN VISION =================
const cursorCircle = document.querySelector('.cursor-circle');
const visionSection = document.getElementById('vision');

if (cursorCircle && visionSection) {
  visionSection.addEventListener('mousemove', e => {
    const rect = visionSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorCircle.style.left = `${x}px`;
    cursorCircle.style.top = `${y}px`;
  });

  // optioneel: verberg de cirkel als je niet over de sectie bent
  visionSection.addEventListener('mouseleave', () => {
    cursorCircle.style.opacity = 0;
  });

  visionSection.addEventListener('mouseenter', () => {
    cursorCircle.style.opacity = 0.7;
  });
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute('href'));

    target.scrollIntoView({
      behavior: 'smooth'
    });
  });
});