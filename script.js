
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

const loveBtn = document.getElementById('loveBtn');
const loveOverlay = document.getElementById('loveOverlay');
const closeLove = document.getElementById('closeLove');
const floatingHearts = document.getElementById('floatingHearts');

const skillBtn = document.getElementById('skillBtn');
const skillOverlay = document.getElementById('skillOverlay');
const closeSkill = document.getElementById('closeSkill');

// MOBILE MENU

if (menuBtn && nav) {

  menuBtn.addEventListener('click', () => {

    nav.classList.toggle('active');

    menuBtn.textContent =
      nav.classList.contains('active') ? '✕' : '☰';

  });

  document.querySelectorAll('#nav a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('active');
      menuBtn.textContent = '☰';

    });

  });

}

// BODY SCROLL CONTROL

function updateBodyScroll() {

  const loveOpen =
    loveOverlay && loveOverlay.classList.contains('active');

  const skillOpen =
    skillOverlay && skillOverlay.classList.contains('active');

  document.body.style.overflow =
    loveOpen || skillOpen ? 'hidden' : '';

}

// NADIA PAGE

let heartTimer = null;

function openNadiaPage() {

  if (!loveOverlay) return;

  closeSkillPage();

  loveOverlay.classList.add('active');

  updateBodyScroll();

  if (!heartTimer && floatingHearts) {

    heartTimer = setInterval(createHeart, 350);

  }

}

function closeNadiaPage() {

  if (!loveOverlay) return;

  loveOverlay.classList.remove('active');

  if (heartTimer) {
    clearInterval(heartTimer);
    heartTimer = null;
  }

  if (floatingHearts) {
    floatingHearts.innerHTML = '';
  }

  updateBodyScroll();

}

if (loveBtn) {
  loveBtn.addEventListener('click', openNadiaPage);
}

if (closeLove) {
  closeLove.addEventListener('click', closeNadiaPage);
}

// FLOATING HEARTS

function createHeart() {

  if (!floatingHearts || !loveOverlay) return;

  if (!loveOverlay.classList.contains('active')) return;

  const heart = document.createElement('span');

  heart.className = 'heart-particle';

  const emojis = ['❤️', '💜', '💕', '💗', '💖'];

  heart.textContent =
    emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left = Math.random() * 100 + '%';

  heart.style.fontSize =
    (15 + Math.random() * 25) + 'px';

  heart.style.animationDuration =
    (4 + Math.random() * 4) + 's';

  floatingHearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);

}

// SKILL PAGE

function openSkillPage() {

  if (!skillOverlay) return;

  closeNadiaPage();

  skillOverlay.classList.add('active');

  updateBodyScroll();

}

function closeSkillPage() {

  if (!skillOverlay) return;

  skillOverlay.classList.remove('active');

  updateBodyScroll();

}

if (skillBtn) {
  skillBtn.addEventListener('click', openSkillPage);
}

if (closeSkill) {
  closeSkill.addEventListener('click', closeSkillPage);
}

// ESCAPE KEY

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {

    closeNadiaPage();

    closeSkillPage();

  }

});
