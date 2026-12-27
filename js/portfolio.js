// Each successive orbit tilts and changes shape around the portrait.
const lines = document.querySelector('#lines');
const ring = lines.firstElementChild;
lines.replaceChildren();
const count = 32;
for (let i = 0; i < count; i++) {
  const angle = i * Math.PI * 2 / count;
  const ellipse = ring.cloneNode();
  ellipse.setAttribute('rx', 225 + 20 * Math.cos(2 * angle + .5));
  ellipse.setAttribute('ry', 174 + 9 * Math.sin(2 * angle));
  ellipse.setAttribute('transform', 'rotate(' + i * 180 / count + ')');
  lines.append(ellipse);
}

const toggle = document.querySelector('.menu');
const header = document.querySelector('header');
toggle.hidden = false;
window.matchMedia('(max-width: 700px)').addEventListener('change', () => menu(false));
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('expanded', open);
  if (open) document.querySelector('#nav a').focus();
}
toggle.addEventListener('click', () => menu(!header.classList.contains('expanded')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    menu(false);
    toggle.focus();
  }
});

// Mark the section currently being read. Jump links work without JavaScript.
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const index = atEnd ? sections.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .33);
  links.forEach((link, i) => {
    if (index === i) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
if (Array.prototype.findLastIndex) {
  markSection();
  addEventListener('scroll', markSection, {passive: true});
  addEventListener('resize', markSection);
}
