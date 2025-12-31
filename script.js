
// ====== COMMON SCREEN HANDLER ======
const screens = document.querySelectorAll('.screen');

function show(id) {
  screens.forEach(screen => screen.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ====== SCREEN 1 TEXT ANIMATION ======
const t1 = document.getElementById('t1');
const t2 = document.getElementById('t2');
const openHeart = document.getElementById('openHeart');

setTimeout(() => t1.classList.remove('hidden'), 1000);
setTimeout(() => t2.classList.remove('hidden'), 2000);
setTimeout(() => openHeart.classList.remove('hidden'), 3000);

// ====== SCREEN 2 LOADING ======
openHeart.addEventListener('click', () => {
  show('screen2');

  let p = 57;
  const fill = document.getElementById('fill');
  const percent = document.getElementById('percent');
  const warning = document.getElementById('warning');

  const interval = setInterval(() => {
    p++;
    percent.innerText = p + "%";
    fill.style.width = p + "%";

    if (p >= 120) {
      clearInterval(interval);
      warning.innerHTML = "⚠ WARNING: TOO CUTE TO HANDLE";

      setTimeout(() => {
        show('screen3');
      }, 2000);
    }
  }, 50);
});

// ====== SCREEN 3 TAP EACH ONE TO REVEAL (FIXED) ======
const items = document.querySelectorAll('.item');

const messages = [
  "❤️You are mine forever❤️",
  "❤️You are too beautiful❤️",
  "❤️you have very kind heart❤️",
  "❤️you are my only supporter❤️",
  "❤️You are effortlessly cute❤️"
];

items.forEach((item, index) => {
  item.addEventListener('click', () => {
    item.innerText = messages[index];
    item.style.background = "rgba(255,255,255,0.15)";
  });
});

// ====== SCREEN 3 → SCREEN 4 ======
const seeMore = document.getElementById('seeMore');
seeMore.addEventListener('click', () => {
  show('screen4');
});

// ====== SCREEN 4 NOTE OPEN ======
const note = document.getElementById('note');
note.addEventListener('click', () => {
  show('screen5');
});

// ====== SCREEN 5 → FINAL SCREEN ======
const oneMore = document.getElementById('oneMore');
oneMore.addEventListener('click', () => {
  show('screen6');
});
