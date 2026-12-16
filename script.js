javascript
/* =====================================
   MAHZIAR WEBSITE - JAVASCRIPT
===================================== */

const $ = (id) => document.getElementById(id);

const menuBtn = $("menuBtn");
const mainNav = $("mainNav");
const extraNav = $("extraNav");

const overlays = [
  $("loveOverlay"),
  $("skillOverlay"),
  $("gameOverlay"),
  $("galleryOverlay"),
  $("musicOverlay")
];

const passwordOverlay = $("passwordOverlay");
const passwordInput = $("passwordInput");
const passwordError = $("passwordError");

const floatingHearts = $("floatingHearts");

let heartTimer = null;
let currentAudio = null;

/* =====================================
   STORAGE
===================================== */

function loadStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

let savedImages = loadStorage("mahziar_gallery");
let savedMusic = loadStorage("mahziar_music");

/* =====================================
   BODY SCROLL
===================================== */

function updateScroll() {
  const hasOpenOverlay =
    overlays.some(page => page?.classList.contains("active")) ||
    passwordOverlay?.classList.contains("active") ||
    $("imageViewer")?.classList.contains("active");

  document.body.classList.toggle("modal-open", hasOpenOverlay);
}

/* =====================================
   NAVIGATION
===================================== */

function closeMenus() {
  mainNav?.classList.remove("active");
  extraNav?.classList.remove("active");
  menuBtn?.classList.remove("active");

  menuBtn?.setAttribute("aria-expanded", "false");
}

menuBtn?.addEventListener("click", () => {
  const isOpen = menuBtn.classList.toggle("active");

  // موبایل: منوی اصلی
  if (window.innerWidth <= 650) {
    mainNav.classList.toggle("active", isOpen);
  }

  // منوی امکانات
  extraNav.classList.toggle("active", isOpen);

  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", closeMenus);
});

document.addEventListener("click", event => {
  if (
    !event.target.closest(".header-actions") &&
    !event.target.closest(".main-nav")
  ) {
    closeMenus();
  }
});

/* =====================================
   OVERLAY SYSTEM
===================================== */

function closeAllPages() {
  overlays.forEach(page => page?.classList.remove("active"));
}

function openPage(page) {
  closeAllPages();

  page?.classList.add("active");

  closeMenus();
  updateScroll();
}

function closePage(page) {
  page?.classList.remove("active");
  updateScroll();
}

/* =====================================
   PASSWORD / NADIA
===================================== */

function openPassword() {
  passwordOverlay.classList.add("active");

  passwordInput.value = "";
  passwordError.textContent = "";

  closeMenus();
  updateScroll();

  setTimeout(() => passwordInput.focus(), 100);
}

$("loveBtn")?.addEventListener("click", openPassword);
$("secretBtn")?.addEventListener("click", openPassword);

function checkPassword() {

  // رمز آزمایشی فعلی
  const correctPassword = "12344321";

  if (passwordInput.value === correctPassword) {

    passwordOverlay.classList.remove("active");

    passwordInput.value = "";
    passwordError.textContent = "";

    openNadia();

  } else {

    passwordError.textContent =
      "رمز عبور اشتباه است! ❌";

    passwordInput.value = "";
    passwordInput.focus();

  }

  updateScroll();
}

$("passwordSubmit")?.addEventListener("click", checkPassword);

passwordInput?.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    checkPassword();
  }
});

function closePassword() {
  passwordOverlay.classList.remove("active");
  passwordInput.value = "";
  passwordError.textContent = "";
  updateScroll();
}

$("passwordClose")?.addEventListener("click", closePassword);

function openNadia() {
  openPage($("loveOverlay"));

  if (!heartTimer) {
    heartTimer = setInterval(createHeart, 450);
  }
}

function closeNadia() {
  closePage($("loveOverlay"));
  stopHearts();
}

$("closeLove")?.addEventListener("click", closeNadia);

/* =====================================
   FLOATING HEARTS
===================================== */

function createHeart() {

  if (
    !$("loveOverlay").classList.contains("active") ||
    !floatingHearts
  ) {
    return;
  }

  const heart = document.createElement("span");

  heart.className = "heart-particle";

  const emojis = ["❤️", "💜", "💕", "💗", "💖"];

  heart.textContent =
    emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left = Math.random() * 100 + "%";

  heart.style.fontSize =
    (15 + Math.random() * 25) + "px";

  const duration = 4 + Math.random() * 4;

  heart.style.animationDuration = duration + "s";

  floatingHearts.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

function stopHearts() {

  if (heartTimer) {
    clearInterval(heartTimer);
    heartTimer = null;
  }

  if (floatingHearts) {
    floatingHearts.innerHTML = "";
  }
}

/* =====================================
   SKILLS
===================================== */

$("skillBtn")?.addEventListener("click", () => {
  openPage($("skillOverlay"));
});

$("closeSkill")?.addEventListener("click", () => {
  closePage($("skillOverlay"));
});

/* =====================================
   GAME
===================================== */

function openGame() {
  openPage($("gameOverlay"));
}

$("gameBtn")?.addEventListener("click", openGame);
$("gameMenuBtn")?.addEventListener("click", openGame);

$("closeGame")?.addEventListener("click", () => {
  closePage($("gameOverlay"));
});

/* =====================================
   GALLERY
===================================== */

$("galleryBtn")?.addEventListener("click", () => {
  openPage($("galleryOverlay"));
});

$("closeGallery")?.addEventListener("click", () => {
  closePage($("galleryOverlay"));
});

function saveGallery() {
  try {
    localStorage.setItem(
      "mahziar_gallery",
      JSON.stringify(savedImages)
    );

    renderGallery();

  } catch {
    alert("فضای ذخیره‌سازی مرورگر کافی نیست.");
  }
}

function validWebURL(value) {
  try {
    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    ) ? url.href : null;

  } catch {
    return null;
  }
}

function renderGallery() {

  const grid = $("galleryGrid");

  if (!grid) return;

  grid.replaceChildren();

  if (savedImages.length === 0) {

    const empty = document.createElement("div");

    empty.className = "empty-state";
    empty.textContent = "هنوز تصویری اضافه نکردی 🖼️";

    grid.appendChild(empty);
    return;
  }

  savedImages.forEach((url, index) => {

    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");

    img.src = url;
    img.alt = "تصویر گالری";
    img.loading = "lazy";

    img.addEventListener("click", () => {
      $("viewerImage").src = url;
      $("imageViewer").classList.add("active");
      updateScroll();
    });

    img.addEventListener("error", () => {
      img.alt = "تصویر قابل نمایش نیست";
    });

    const remove = document.createElement("button");

    remove.className = "gallery-delete";
    remove.textContent = "حذف ✕";

    remove.addEventListener("click", () => {

      savedImages.splice(index, 1);

      saveGallery();

    });

    item.append(img, remove);

    grid.appendChild(item);

  });
}

$("addImageBtn")?.addEventListener("click", () => {

  const input = $("galleryUrl");
  const url = validWebURL(input.value.trim());

  if (!url) {
    alert("لطفاً لینک معتبر تصویر وارد کن.");
    return;
  }

  if (savedImages.length >= 100) {
    alert("حداکثر ۱۰۰ تصویر می‌توانی اضافه کنی.");
    return;
  }

  savedImages.push(url);

  saveGallery();

  input.value = "";

});

$("galleryUrl")?.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    $("addImageBtn").click();
  }
});

/* IMAGE VIEWER */

function closeViewer() {
  $("imageViewer").classList.remove("active");
  $("viewerImage").src = "";
  updateScroll();
}

$("closeViewer")?.addEventListener("click", closeViewer);

$("imageViewer")?.addEventListener("click", event => {
  if (event.target === $("imageViewer")) {
    closeViewer();
  }
});

/* =====================================
   MUSIC PLAYER
===================================== */

$("musicBtn")?.addEventListener("click", () => {
  openPage($("musicOverlay"));
});

$("closeMusic")?.addEventListener("click", () => {
  closePage($("musicOverlay"));
});

function saveMusic() {

  try {

    localStorage.setItem(
      "mahziar_music",
      JSON.stringify(savedMusic)
    );

    renderMusic();

  } catch {
    alert("فضای ذخیره‌سازی مرورگر کافی نیست.");
  }

}

function renderMusic() {

  const list = $("musicList");

  if (!list) return;

  list.replaceChildren();

  if (savedMusic.length === 0) {

    const empty = document.createElement("div");

    empty.className = "empty-state";
    empty.textContent = "هنوز آهنگی اضافه نکردی 🎧";

    list.appendChild(empty);
    return;
  }

  savedMusic.forEach((song, index) => {

    const item = document.createElement("div");
    item.className = "music-item";

    const icon = document.createElement("span");
    icon.className = "music-icon";
    icon.textContent = "🎵";

    const info = document.createElement("div");
    info.className = "music-info";

    const title = document.createElement("h3");
    title.textContent = song.title;

    const audio = document.createElement("audio");

    audio.controls = true;
    audio.preload = "none";
    audio.src = song.url;

    audio.addEventListener("play", () => {

      if (currentAudio && currentAudio !== audio) {
        currentAudio.pause();
      }

      currentAudio = audio;

    });

    audio.addEventListener("ended", () => {
      if (currentAudio === audio) {
        currentAudio = null;
      }
    });

    const remove = document.createElement("button");

    remove.className = "music-delete";
    remove.textContent = "حذف ✕";

    remove.addEventListener("click", () => {

      audio.pause();

      if (currentAudio === audio) {
        currentAudio = null;
      }

      savedMusic.splice(index, 1);

      saveMusic();

    });

    info.append(title, audio);

    item.append(icon, info, remove);

    list.appendChild(item);

  });

}

$("addMusicBtn")?.addEventListener("click", () => {

  const title = $("musicTitle").value.trim();
  const url = validWebURL($("musicUrl").value.trim());

  if (!title || !url) {
    alert("نام آهنگ و لینک معتبر آن را وارد کن.");
    return;
  }

  if (savedMusic.length >= 50) {
    alert("حداکثر ۵۰ آهنگ می‌توانی اضافه کنی.");
    return;
  }

  savedMusic.push({
    title: title,
    url: url
  });

  saveMusic();

  $("musicTitle").value = "";
  $("musicUrl").value = "";

});

$("musicUrl")?.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    $("addMusicBtn").click();
  }
});

/* =====================================
   BACK TO TOP
===================================== */

window.addEventListener("scroll", () => {

  $("backTop")?.classList.toggle(
    "visible",
    window.scrollY > 400
  );

});

$("backTop")?.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

/* =====================================
   ESCAPE KEY
===================================== */

document.addEventListener("keydown", event => {

  if (event.key !== "Escape") return;

  closeAllPages();
  closePassword();
  closeViewer();
  stopHearts();
  closeMenus();

  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  updateScroll();

});

/* =====================================
   INITIALIZATION
===================================== */

renderGallery();
renderMusic();

updateScroll();

console.log("MAHZIAR WEBSITE LOADED SUCCESSFULLY 💜");
