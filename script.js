
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

const loveBtn = document.getElementById('loveBtn');
const loveOverlay = document.getElementById('loveOverlay');
const closeLove = document.getElementById('closeLove');
const floatingHearts = document.getElementById('floatingHearts');

// منوی موبایل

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

// صفحه اختصاصی نادیا

let heartTimer = null;

// باز کردن صفحه نادیا

function openNadiaPage() {

  if (!loveOverlay) return;

  loveOverlay.classList.add('active');

  document.body.style.overflow = 'hidden';

  if (!heartTimer && floatingHearts) {

    heartTimer = setInterval(createHeart, 350);

  }

}

// بستن صفحه نادیا

function closeNadiaPage() {

  if (!loveOverlay) return;

  loveOverlay.classList.remove('active');

  document.body.style.overflow = '';

  clearInterval(heartTimer);

  heartTimer = null;

  if (floatingHearts) {
    floatingHearts.innerHTML = '';
  }

}

// اتصال دکمه ها

if (loveBtn) {
  loveBtn.addEventListener('click', openNadiaPage);
}

if (closeLove) {
  closeLove.addEventListener('click', closeNadiaPage);
}

// بستن با دکمه Escape

document.addEventListener('keydown', (event) => {

  if (event.key === 'Escape') {
    closeNadiaPage();
  }

});

// ساخت قلب های شناور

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
