const root = document.documentElement;
const theme = document.querySelector('#theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');

const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit'
});
function tick() { clock.textContent = format.format(new Date()) }
tick();
setInterval(tick, 10000);

const camera = document.querySelector('.camera');
document.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType === 'touch') return;
  const x = event.clientX / innerWidth - .5;
  const y = event.clientY / innerHeight - .5;
  camera.style.setProperty('--glint-x', x * 80 + '%');
  camera.style.setProperty('--glint-y', y * 100 + '%');
  document.body.style.setProperty('--mx', event.clientX + 'px');
  document.body.style.setProperty('--my', event.clientY + 'px');
});
root.addEventListener('pointerleave', () => {
  document.body.style.removeProperty('--mx');
  document.body.style.removeProperty('--my');
  camera.style.removeProperty('--glint-x');
  camera.style.removeProperty('--glint-y');
});

function applyTheme(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
}
let preference = root.dataset.theme;
applyTheme(preference ? preference === 'dark' : systemDark.matches);
systemDark.onchange = () => { if (!preference) applyTheme(systemDark.matches) };
theme.onclick = () => {
  applyTheme(root.dataset.theme !== 'dark');
  preference = root.dataset.theme;
  try { localStorage.theme = preference } catch {}
};

const viewer = document.querySelector('#viewer');
const photos = [...document.querySelectorAll('.photos a')];
const fullPhoto = viewer.querySelector('img');
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const link = photos[currentPhoto];
  fullPhoto.src = link.href;
  fullPhoto.alt = link.querySelector('img').alt;
  viewer.querySelector('span').textContent = (currentPhoto + 1) + ' / ' + photos.length;
}

photos.forEach((link, index) => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.controls button:first-child').onclick = () => showPhoto(currentPhoto - 1);
viewer.querySelector('.controls button:last-child').onclick = () => showPhoto(currentPhoto + 1);
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

let swipeStart;
fullPhoto.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
});
fullPhoto.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - swipeStart.clientX;
  const dy = end.clientY - swipeStart.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy))) showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
  swipeStart = null;
});
