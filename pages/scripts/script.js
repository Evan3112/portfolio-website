const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
};
// Close the menu after tapping a link
navbar.addEventListener('click', e => {
  if (e.target.closest('a')) {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
  }
});

// Highlight the menu link for the section on screen
window.addEventListener('scroll', () => {
  document.querySelectorAll('section[id]').forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top && window.scrollY < top + sec.offsetHeight) {
      document.querySelectorAll('.navbar a[href^="#"]').forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === '#' + sec.id));
    }
  });
});

if (window.Typed && document.querySelector('.multiple-text')) {
  new Typed('.multiple-text', {
    strings: ['Developer', 'Designer', 'Creator'],
    typeSpeed: 100, backSpeed: 50, backDelay: 1000, loop: true
  });
}

// Temporary, until Round 2
document.querySelector('.contact form')?.addEventListener('submit', e => {
  e.preventDefault();
  alert("This form isn't connected yet.");
});

if (window.ScrollReveal) {
  const sr = ScrollReveal({ distance: '50px', duration: 900, delay: 100 });
  sr.reveal('.home-content, .heading', { origin: 'top' });
  sr.reveal('.home-img, .about-content, .projects-container, .exp-card, .carousel-container, .contact form', { origin: 'bottom' });
  sr.reveal('.timeline-item:nth-child(odd)', { origin: 'left' });
  sr.reveal('.timeline-item:nth-child(even)', { origin: 'right' });
}