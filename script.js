const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Gentle image parallax, disabled for reduced-motion preferences.
const heroImage = document.querySelector('.hero-image');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const y = Math.min(window.scrollY * 0.22, 180);
    heroImage.style.transform = `scale(1.06) translateY(${y}px)`;
  }, { passive: true });
}

// VIDEO SETUP: replace the empty src below with your Google Drive /preview URL.
// Example: https://drive.google.com/file/d/YOUR_FILE_ID/preview
const driveEmbedUrl = 'https://drive.google.com/file/d/19sMa9SRce-3rYM37YNRIk2UgSiVm9_GV/preview';if (driveEmbedUrl.trim()) {
  const frame = document.getElementById('driveVideo');
  frame.src = driveEmbedUrl.trim();
  frame.style.display = 'block';
  document.getElementById('videoPlaceholder').style.display = 'none';
}
