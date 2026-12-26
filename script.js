const whatsappLink = document.getElementById('whatsappShare');

if (whatsappLink) {
  const invitation = 'You are invited to the wedding of Navaneetha Gopala Krishnan and Akila. Reception: 19 January 2027 at 6:30 PM onwards. Wedding: 20 January 2027 from 10:30 AM to 12:00 PM. Sri Pachai Amman Thirumana Mandapam, Azhagar Salai, Old Pallavaram, Chennai – 117. Venue map: https://maps.app.goo.gl/5HNoP17m8MMCMf9G8';
  whatsappLink.href = `https://wa.me/?text=${encodeURIComponent(invitation)}`;
}

const slides = Array.from(document.querySelectorAll('.hero-section, .invite-section, .events-section, .footer-section'));
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === activeSlide;
    slide.classList.toggle('is-active', active);
    slide.setAttribute('aria-hidden', String(!active));
  });
}

let wheelLocked = false;
window.addEventListener('wheel', (event) => {
  if (wheelLocked || Math.abs(event.deltaY) < 20) return;
  wheelLocked = true;
  showSlide(activeSlide + (event.deltaY > 0 ? 1 : -1));
  window.setTimeout(() => { wheelLocked = false; }, 650);
}, { passive: true });

let touchStartY = null;
window.addEventListener('touchstart', (event) => {
  touchStartY = event.changedTouches[0]?.clientY ?? null;
}, { passive: true });
window.addEventListener('touchend', (event) => {
  if (touchStartY === null) return;
  const distance = touchStartY - (event.changedTouches[0]?.clientY ?? touchStartY);
  if (Math.abs(distance) > 45) showSlide(activeSlide + (distance > 0 ? 1 : -1));
  touchStartY = null;
}, { passive: true });

window.addEventListener('keydown', (event) => {
  if (['ArrowDown', 'PageDown', ' '].includes(event.key)) {
    event.preventDefault();
    showSlide(activeSlide + 1);
  } else if (['ArrowUp', 'PageUp'].includes(event.key)) {
    event.preventDefault();
    showSlide(activeSlide - 1);
  }
});

showSlide(0);
