
/* =========================
   ELEMENTS
========================= */

const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

// LOVE
const loveBtn = document.getElementById('loveBtn');
const loveOverlay = document.getElementById('loveOverlay');
const closeLove = document.getElementById('closeLove');
const floatingHearts = document.getElementById('floatingHearts');

// SKILLS
const skillBtn = document.getElementById('skillBtn');
const skillOverlay = document.getElementById('skillOverlay');
const closeSkill = document.getElementById('closeSkill');

// GAME
const gameBtn = document.getElementById('gameBtn');
const gameOverlay = document.getElementById('gameOverlay');
const closeGame = document.getElementById('closeGame');

// PASSWORD
const passwordOverlay = document.getElementById('passwordOverlay');
const passwordInput = document.getElementById('passwordInput');
const passwordSubmit = document.getElementById('passwordSubmit');
const passwordError = document.getElementById('passwordError');
const passwordClose = document.getElementById('passwordClose');

// GALLERY
const galleryBtn = document.getElementById('galleryBtn');
const galleryOverlay = document.getElementById('galleryOverlay');
const closeGallery = document.getElementById('closeGallery');
const galleryUrl = document.getElementById('galleryUrl');
const addImageBtn = document.getElementById('addImageBtn');
const galleryGrid = document.getElementById('galleryGrid');

// MUSIC
const musicBtn = document.getElementById('musicBtn');
const musicOverlay = document.getElementById('musicOverlay');
const closeMusic = document.getElementById('closeMusic');
const musicTitle = document.getElementById('musicTitle');
const musicUrl = document.getElementById('musicUrl');
const addMusicBtn = document.getElementById('addMusicBtn');
const musicList = document.getElementById('musicList');


/* =========================
   MENU
========================= */

function closeMenu() {
  nav?.classList.remove('active');

  if (menuBtn) menuBtn.textContent = '☰';
}

menuBtn?.addEventListener('click', () => {
  nav.classList.toggle('active');

  menuBtn.textContent =
    nav.classList.contains('active') ? '✕' : '☰';
});


/* =========================
   OVERLAY CONTROL
========================= */

const overlays = [
  loveOverlay,
  skillOverlay,
  gameOverlay,
  galleryOverlay,
  musicOverlay
];

function closeAllPages() {
  overlays.forEach(page => page?.classList.remove('active'));
}

function updateBodyScroll() {
  const pageOpen = overlays.some(
    page => page?.classList.contains('active')
  );

  const passwordOpen =
    passwordOverlay?.classList.contains('active');

  document.body.style.overflow =
    pageOpen || passwordOpen ? 'hidden' : '';
}

function openPage(page) {
  closeAllPages();

  page?.classList.add('active');

  closeMenu();
  updateBodyScroll();
}

function closePage(page) {
  page?.classList.remove('active');
  updateBodyScroll();
}


/* =========================
   LOVE / NADIA
========================= */

let heartTimer = null;

function createHeart() {
  if (!floatingHearts || !loveOverlay?.classList.contains('active')) {
    return;
  }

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

  setTimeout(() => heart.remove(), 8000);
}

function openNadiaPage() {
  openPage(loveOverlay);

  if (!heartTimer) {
    heartTimer = setInterval(createHeart, 350);
  }
}

function closeNadiaPage() {
  closePage(loveOverlay);

  if (heartTimer) {
    clearInterval(heartTimer);
    heartTimer = null;
  }

  if (floatingHearts) {
    floatingHearts.innerHTML = '';
  }
}

loveBtn?.addEventListener('click', () => {
  passwordOverlay.classList.add('active');
  passwordInput.value = '';
  passwordError.textContent = '';
  closeMenu();
  updateBodyScroll();
  passwordInput.focus();
});

closeLove?.addEventListener('click', closeNadiaPage);


/* =========================
   PASSWORD
========================= */

function checkPassword() {
  if (passwordInput.value === '12344321') {

    passwordOverlay.classList.remove('active');

    passwordInput.value = '';
    passwordError.textContent = '';

    openNadiaPage();

  } else {

    passwordError.textContent =
      'رمز عبور اشتباه است! ❌';

    passwordInput.value = '';
    passwordInput.focus();
  }

  updateBodyScroll();
}

passwordSubmit?.addEventListener('click', checkPassword);

passwordInput?.addEventListener('keydown', event => {
  if (event.key === 'Enter') checkPassword();
});

passwordClose?.addEventListener('click', () => {
  passwordOverlay.classList.remove('active');
  passwordInput.value = '';
  passwordError.textContent = '';
  updateBodyScroll();
});


/* =========================
   SKILLS
========================= */

skillBtn?.addEventListener('click', () => {
  openPage(skillOverlay);
});

closeSkill?.addEventListener('click', () => {
  closePage(skillOverlay);
});


/* =========================
   GAME
========================= */

function openGamePage() {
  openPage(gameOverlay);
}

gameBtn?.addEventListener('click', openGamePage);

closeGame?.addEventListener('click', () => {
  closePage(gameOverlay);
});

document.getElementById('gameMenuBtn')
  ?.addEventListener('click', openGamePage);


/* =========================
   GALLERY
========================= */

galleryBtn?.addEventListener('click', () => {
  openPage(galleryOverlay);
});

closeGallery?.addEventListener('click', () => {
  closePage(galleryOverlay);
});

let savedImages = [];

try {
  savedImages = JSON.parse(
    localStorage.getItem('mahziar_gallery') || '[]'
  );
} catch {
  savedImages = [];
}

function renderGallery() {
  if (!galleryGrid) return;

  galleryGrid.innerHTML = '';

  if (savedImages.length === 0) {
    galleryGrid.innerHTML =
      '<div class="gallery-empty">هنوز تصویری اضافه نکردی 🖼️</div>';
    return;
  }

  savedImages.forEach((url, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';

    const image = document.createElement('img');
    image.src = url;
    image.alt = 'تصویر گالری';
    image.loading = 'lazy';

    image.addEventListener('error', () => {
      image.alt = 'تصویر قابل نمایش نیست';
    });

    const remove = document.createElement('button');
    remove.textContent = '✕';
    remove.className = 'delete-item';

    remove.addEventListener('click', () => {
      savedImages.splice(index, 1);
      saveGallery();
    });

    item.append(image, remove);
    galleryGrid.appendChild(item);
  });
}

function saveGallery() {
  try {
    localStorage.setItem(
      'mahziar_gallery',
      JSON.stringify(savedImages)
    );
  } catch {
    alert('فضای ذخیره‌سازی مرورگر کافی نیست.');
  }

  renderGallery();
}

addImageBtn?.addEventListener('click', () => {
  const url = galleryUrl.value.trim();

  try {
    const parsed = new URL(url);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error();
    }

    savedImages.push(url);

    saveGallery();

    galleryUrl.value = '';

  } catch {
    alert('لطفاً یک لینک معتبر تصویر وارد کن.');
  }
});

renderGallery();


/* =========================
   MUSIC PLAYER
========================= */

let savedMusic = [];

try {
  savedMusic = JSON.parse(
    localStorage.getItem('mahziar_music') || '[]'
  );
} catch {
  savedMusic = [];
}

let currentAudio = null;

function renderMusic() {
  if (!musicList) return;

  musicList.innerHTML = '';

  if (savedMusic.length === 0) {
    musicList.innerHTML =
      '<div class="music-empty">هنوز آهنگی اضافه نکردی 🎧</div>';
    return;
  }

  savedMusic.forEach((song, index) => {
    const item = document.createElement('div');
    item.className = 'music-item';

    const title = document.createElement('h3');
    title.textContent = '🎵 ' + song.title;

    const audio = document.createElement('audio');
    audio.controls = true;
    audio.preload = 'none';
    audio.src = song.url;

    audio.addEventListener('play', () => {
      if (currentAudio && currentAudio !== audio) {
        currentAudio.pause();
      }

      currentAudio = audio;
    });

    const remove = document.createElement('button');
    remove.textContent = 'حذف آهنگ ✕';
    remove.className = 'delete-item';

    remove.addEventListener('click', () => {
      audio.pause();

      if (currentAudio === audio) {
        currentAudio = null;
      }

      savedMusic.splice(index, 1);
      saveMusic();
    });

    item.append(title, audio, remove);
    musicList.appendChild(item);
  });
}

function saveMusic() {
  try {
    localStorage.setItem(
      'mahziar_music',
      JSON.stringify(savedMusic)
    );
  } catch {
    alert('فضای ذخیره‌سازی مرورگر کافی نیست.');
  }

  renderMusic();
}

musicBtn?.addEventListener('click', () => {
  openPage(musicOverlay);
});

closeMusic?.addEventListener('click', () => {
  closePage(musicOverlay);
});

addMusicBtn?.addEventListener('click', () => {
  const title = musicTitle.value.trim();
  const url = musicUrl.value.trim();

  if (!title || !url) {
    alert('نام آهنگ و لینک آن را وارد کن.');
    return;
  }

  try {
    const parsed = new URL(url);

    if (!['http:', 'https:'].includes(parsed.protocol)) {
      throw new Error();
    }

    savedMusic.push({ title, url });

    saveMusic();

    musicTitle.value = '';
    musicUrl.value = '';

  } catch {
    alert('لینک معتبر وارد کن.');
  }
});

renderMusic();


/* =========================
   ESCAPE KEY
========================= */

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeAllPages();

    if (heartTimer) {
      clearInterval(heartTimer);
      heartTimer = null;
    }

    if (floatingHearts) {
      floatingHearts.innerHTML = '';
    }

    passwordOverlay?.classList.remove('active');

    closeMenu();
    updateBodyScroll();
  }
});

/* =========================================
   MAHZIAR ULTRA PREMIUM INTERACTIONS
========================================= */

const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const header = document.querySelector("header");

// SCROLL EFFECTS

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const scrollHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    scrollHeight > 0
      ? (scrollTop / scrollHeight) * 100
      : 0;

  if (progressBar) {
    progressBar.style.width = progress + "%";
  }

  if (backToTop) {
    backToTop.classList.toggle(
      "visible",
      scrollTop > 400
    );
  }

  if (header) {
    header.classList.toggle(
      "scrolled",
      scrollTop > 30
    );
  }
}, { passive: true });

// BACK TO TOP

backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
  ".section h2, .section > p, .card, .contact-card"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}
