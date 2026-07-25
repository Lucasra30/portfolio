const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('menuOverlay');
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const navLinks = [...document.querySelectorAll('.sidebar nav a')];
const sections = [...document.querySelectorAll('main section[id]')];
const progress = document.getElementById('pageProgress');
const backToTop = document.getElementById('backToTop');

function setMenu(open) {
  sidebar.classList.toggle('open', open);
  overlay.classList.toggle('visible', open);
}
menuToggle.addEventListener('click', () => setMenu(true));
closeMenu.addEventListener('click', () => setMenu(false));
overlay.addEventListener('click', () => setMenu(false));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

document.getElementById('year').textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const roles = ['Laravel', 'PHP', 'JavaScript', 'Linux', 'Nginx', 'MySQL', 'Automação'];
let roleIndex = 0;
const typingText = document.getElementById('typingText');
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  typingText.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 350 });
  typingText.textContent = roles[roleIndex];
}, 1900);

function updateScroll() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable ? (scrollTop / scrollable) * 100 : 0}%`;
  backToTop.classList.toggle('visible', scrollTop > 650);

  let current = sections[0]?.id;
  sections.forEach(section => {
    if (scrollTop >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
