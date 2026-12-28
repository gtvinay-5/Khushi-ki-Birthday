/* ============================================================
   KHUSHI — A BIRTHDAY WORLD MADE WITH LOVE
   ============================================================
   ★★★  HOW TO REPLACE PHOTOS / VIDEO / MUSIC  ★★★

   1) PHOTOS (sister):  copy your photos into  assets/photos/
      e.g. assets/photos/khushi1.jpg , khushi2.jpg , khushi3.jpg
   2) MEMORIES:         copy shared photos into assets/memories/
      e.g. assets/memories/memory1.jpg , memory2.jpg , memory3.jpg
   3) VIDEO:            copy your video to assets/videos/memory-video1.mp4
   4) MUSIC:            copy your song to assets/music/birthday-song.mp3
      (a soft demo tune is included so the play button works right away)

   To ADD or REMOVE gallery photos, just edit the MEDIA list below —
   one line per photo. You never need to touch any other code.
   ============================================================ */

'use strict';

/* ============================================================
   ★★★ OWNER: APNI 4 PHOTOS YAHIN LAGAYI JAYENGI ★★★
   Sirf 4 photo slots hain (photo1..photo4). Apni photo files ko
   inhi naamon se assets/photos/ folder mein daal dena:
     photo1.jpg -> sabse pyaari photo (gallery mein pehli)
     photo2.jpg -> dusri best photo
     photo3.jpg -> teesri best photo
     photo4.jpg -> sabse emotional/favourite photo (aakhri)
   Har photo ka caption (neeche likha text) bhi aap badal sakte ho.
   ============================================================ */
const MEDIA = {
  music: 'assets/music/birthday-song.mp3',
  photos: [
    { src: 'assets/photos/photo1.jpg', caption: 'Kuch yaadein kabhi purani nahi hoti.' },
    { src: 'assets/photos/photo2.jpg', caption: 'Little moments, beautiful memories.' },
    { src: 'assets/photos/photo3.jpg', caption: 'Ye moments hamesha special rahenge.' },
    { src: 'assets/photos/photo4.jpg', caption: 'Some memories deserve to stay forever. ❤️' },
  ],
  video: 'assets/videos/memory-video1.mp4',
  videoPoster: 'assets/images/video-poster.jpg',
};

/* Birthday: 1 January 2027, 00:00:00 Asia/Kolkata (IST = UTC+5:30) */
let TARGET_UTC = Date.UTC(2027, 0, 1, 0, 0, 0) - (5 * 60 + 30) * 60 * 1000;

/* ★★★ COUNTDOWN SWITCH: true = ON (final surprise), false = OFF (seedha experience) ★★★ */
const COUNTDOWN_ENABLED = false;
/* Test-only override (ignored in normal use): ?testOffsetMs=<ms> shifts the
   birthday moment — used by the automated browser tests. */
try {
  const _off = parseInt(new URLSearchParams(location.search).get('testOffsetMs') || '', 10);
  if (Number.isFinite(_off)) TARGET_UTC += _off;
} catch (e) { /* ignore */ }
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s) => document.querySelector(s);

/* ---------- small helpers ---------- */
function toast(msg, ms = 3200) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), ms);
}
function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }
function launchConfetti(n = 130) {
  if (REDUCED) return;
  const c = $('#confettiCanvas'), ctx = c.getContext('2d');
  const resize = () => { c.width = innerWidth; c.height = innerHeight; };
  resize();
  const colors = ['#e8c97a', '#f6e3b4', '#ffb3c7', '#c4b5fd', '#fff6e0'];
  const parts = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.5,
    y: innerHeight * 0.35,
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 11 - 4,
    s: 4 + Math.random() * 7,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.25,
    col: colors[(Math.random() * colors.length) | 0],
    heart: Math.random() < 0.18,
  }));
  const start = performance.now();
  (function tick(now) {
    ctx.clearRect(0, 0, c.width, c.height);
    let alive = false;
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.r += p.vr;
      if (p.y < c.height + 30 && now - start < 4500) alive = true;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.col; ctx.globalAlpha = Math.max(0, 1 - (now - start) / 4500);
      if (p.heart) {
        const s = p.s * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.7);
        ctx.bezierCurveTo(-s * 1.1, 0, -s * 0.6, -s * 1.1, 0, -s * 0.4);
        ctx.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.1, 0, 0, s * 0.7);
        ctx.fill();
      } else {
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.62);
      }
      ctx.restore();
    }
    if (alive) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, c.width, c.height);
  })(start);
}

/* ---------- starry sky background ---------- */
(function stars() {
  const c = $('#starsCanvas'), ctx = c.getContext('2d');
  let stars = [], meteors = [], W, H;
  function resize() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    const count = Math.min(220, Math.floor(W * H / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      p: Math.random() * Math.PI * 2,
      sp: 0.008 + Math.random() * 0.02,
    }));
  }
  resize();
  addEventListener('resize', resize);
  let lastMeteor = 0;
  (function tick(now) {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      s.p += s.sp;
      const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(s.p));
      ctx.globalAlpha = a;
      ctx.fillStyle = '#fdf3d8';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!REDUCED && now - lastMeteor > 7000 && Math.random() < 0.004) {
      lastMeteor = now;
      meteors.push({ x: Math.random() * W * 0.7 + W * 0.2, y: Math.random() * H * 0.25, vx: -6 - Math.random() * 3, vy: 3 + Math.random() * 1.5, life: 1 });
    }
    meteors = meteors.filter(m => m.life > 0);
    for (const m of meteors) {
      m.x += m.vx; m.y += m.vy; m.life -= 0.016;
      const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
      g.addColorStop(0, `rgba(253,246,236,${0.9 * m.life})`);
      g.addColorStop(1, 'rgba(253,246,236,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12); ctx.stroke();
    }
    requestAnimationFrame(tick);
  })(0);
})();

/* ---------- music ---------- */
(function music() {
  const audio = $('#bgMusic');
  audio.src = MEDIA.music;
  const toggle = $('#musicToggle'), vol = $('#musicVolume');
  audio.volume = vol.value / 100;
  function setUI(playing) {
    $('#musicIconPlay').style.display = playing ? 'none' : '';
    $('#musicIconPause').style.display = playing ? '' : 'none';
    toggle.classList.toggle('playing', playing);
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
  }
  toggle.addEventListener('click', async () => {
    try {
      if (audio.paused) { await audio.play(); setUI(true); toast('Music on 🎵 — enjoy, Didi!'); }
      else { audio.pause(); setUI(false); }
    } catch (e) {
      toast('Music could not start — please tap play again 🎵');
    }
  });
  vol.addEventListener('input', () => { audio.volume = vol.value / 100; });
  audio.addEventListener('ended', () => setUI(false));
  audio.addEventListener('error', () => toast('Music file not found — add assets/music/birthday-song.mp3 🎵'), { once: true });
})();

/* ---------- flow: gate → countdown → experience ---------- */
const gate = $('#gate'), countdownScene = $('#countdownScene'), experience = $('#experience');
let countdownTimer = null, revealDone = false, revealStarted = false;

function showCountdown() {
  gate.hidden = true;
  countdownScene.hidden = false;
  tickCountdown();
  countdownTimer = setInterval(tickCountdown, 250);
}
function showExperience(withReveal) {
  clearInterval(countdownTimer);
  countdownScene.hidden = true;
  gate.hidden = true;
  experience.hidden = false;
  initExperience();
  if (withReveal && !revealStarted) startReveal();
  else { $('#revealGreeting').classList.add('show'); $('#skipRevealBtn').style.display = 'none'; }
  observeReveals();
  window.scrollTo({ top: 0 });
}
function tickCountdown() {
  const diff = TARGET_UTC - Date.now();
  if (diff <= 0) { showExperience(true); return; }
  const totalSec = Math.floor(diff / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor(totalSec % 86400 / 3600);
  const m = Math.floor(totalSec % 3600 / 60);
  const s = totalSec % 60;
  $('#cdDays').textContent = pad(d);
  $('#cdHours').textContent = pad(h);
  $('#cdMinutes').textContent = pad(m);
  $('#cdSeconds').textContent = pad(s);
  /* progress ring = fraction of the last 24h remaining */
  const frac = Math.min(1, diff / (24 * 3600 * 1000));
  $('#ringProgress').style.strokeDashoffset = (578.05 * (1 - frac)).toFixed(1);
  /* clock hands (IST time) */
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const ih = ist.getUTCHours() % 12, im = ist.getUTCMinutes(), isec = ist.getUTCSeconds();
  const q = (sel, deg) => { const el = $(sel); if (el) el.style.transform = `rotate(${deg}deg)`; };
  q('.hand-hour', ih * 30 + im * 0.5);
  q('.hand-minute', im * 6 + isec * 0.1);
  q('.hand-second', isec * 6);
}
$('#openSurpriseBtn').addEventListener('click', () => {
  if (!COUNTDOWN_ENABLED || Date.now() >= TARGET_UTC) showExperience(true);
  else showCountdown();
});
$('#skipRevealBtn').addEventListener('click', () => {
  stopReveal(true);
  $('#revealGreeting').classList.add('show');
  toast('Happy Birthday, Khushi Didi! ❤️');
});

/* ---------- particle typography reveal ---------- */
let revealRAF = null, revealParticles = [], revealTargets = [];
function buildTargets(text, W, H, fontPx) {
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const octx = off.getContext('2d');
  octx.font = `900 ${fontPx}px "Playfair Display", Georgia, serif`;
  octx.textAlign = 'center'; octx.textBaseline = 'middle';
  octx.fillStyle = '#fff';
  octx.fillText(text, W / 2, H / 2);
  const data = octx.getImageData(0, 0, W, H).data;
  const gap = W < 520 ? 4 : 5;
  const pts = [];
  for (let y = 0; y < H; y += gap)
    for (let x = 0; x < W; x += gap)
      if (data[(y * W + x) * 4 + 3] > 128) pts.push({ x, y });
  return pts;
}
function startReveal() {
  revealStarted = true;
  const scene = $('#revealScene');
  const canvas = $('#particleCanvas'), ctx = canvas.getContext('2d');
  const W = scene.clientWidth, H = scene.clientHeight;
  canvas.width = W; canvas.height = H;
  /* fit the longest line inside 86% of the width so letters never clip */
  const probe = document.createElement('canvas').getContext('2d');
  probe.font = '900 100px "Playfair Display", Georgia, serif';
  const longest = Math.max(probe.measureText('HAPPY BIRTHDAY').width, probe.measureText('KHUSHI DIDI ❤️').width);
  const fontPx = Math.min((W * 0.86) / (longest / 100), H * 0.2, 120);
  const lines = ['HAPPY BIRTHDAY', 'KHUSHI DIDI ❤️'];
  let li = 0, phase = 'gather', phaseT = performance.now();

  function spawnTargets() {
    revealTargets = buildTargets(lines[li], W, H, fontPx);
    const count = Math.min(revealTargets.length, W < 520 ? 900 : 1500);
    revealParticles = Array.from({ length: count }, (_, i) => {
      const t = revealTargets[(i * revealTargets.length / count) | 0];
      return {
        x: Math.random() * W, y: Math.random() * H,
        tx: t.x, ty: t.y,
        vx: (Math.random() - 0.5) * 2, vy: (Math.random() - 0.5) * 2,
        s: 1.2 + Math.random() * 1.8,
        hue: Math.random() < 0.75 ? 45 : (Math.random() < 0.5 ? 340 : 265),
        tw: Math.random() * Math.PI * 2,
      };
    });
  }
  spawnTargets();
  launchConfetti(90);

  (function tick(now) {
    revealRAF = requestAnimationFrame(tick);
    const t = (now - phaseT) / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const p of revealParticles) {
      p.tw += 0.06;
      if (phase === 'gather') {
        p.vx += (p.tx - p.x) * 0.012; p.vy += (p.ty - p.y) * 0.012;
      } else if (phase === 'disperse') {
        const dx = p.x - W / 2, dy = p.y - H / 2, d = Math.hypot(dx, dy) || 1;
        p.vx += dx / d * 0.55; p.vy += dy / d * 0.55 - 0.06;
      } else {
        p.vx += (Math.random() - 0.5) * 0.06; p.vy += (Math.random() - 0.5) * 0.06 - 0.015;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      }
      p.vx *= 0.9; p.vy *= 0.9;
      p.x += p.vx; p.y += p.vy;
      const flicker = 0.65 + 0.35 * Math.sin(p.tw);
      ctx.globalAlpha = flicker;
      ctx.fillStyle = `hsl(${p.hue},85%,${68 + 12 * Math.sin(p.tw)}%)`;
      ctx.shadowColor = 'rgba(232,201,122,.8)'; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill();
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;

    if (phase === 'gather' && t > 3.4) {
      phase = 'hold'; phaseT = now;
      if (li === 0) launchConfetti(70);
    } else if (phase === 'hold' && t > 2.4) {
      if (li === 0) { li = 1; phase = 'disperse'; phaseT = now; }
      else { finishReveal(); return; }
    } else if (phase === 'disperse' && t > 1.1) {
      phase = 'gather'; phaseT = now; spawnTargets();
    }
  })(performance.now());
}
function finishReveal() {
  stopReveal(false);
  revealDone = true;
  $('#revealGreeting').classList.add('show');
  $('#skipRevealBtn').style.display = 'none';
  launchConfetti(160);
  setTimeout(() => launchConfetti(90), 700);
}
function stopReveal(final) {
  if (revealRAF) cancelAnimationFrame(revealRAF);
  revealRAF = null;
  const c = $('#particleCanvas'), ctx = c.getContext('2d');
  ctx && ctx.clearRect(0, 0, c.width, c.height);
  if (final) { revealDone = true; $('#skipRevealBtn').style.display = 'none'; }
}

/* ---------- experience widgets ---------- */
let experienceInit = false;
function initExperience() {
  if (experienceInit) return;
  experienceInit = true;
  buildGallery();
  initWishes();
  initLetters();
  initCelebration();
  const v = $('#memoryVideo');
  if (v) { v.poster = MEDIA.videoPoster; v.src = MEDIA.video; }
}

/* scroll reveal */
let revealObserver = null;
function observeReveals() {
  if (revealObserver) return;
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ---------- wishes ---------- */
/* ============================================================
   ★★★ OWNER: WISHES KE MESSAGES YAHAN BADLE JAYENGE ★★★
   Neeche har line ek wish hai. Apna message quotes ke andar
   likh dena, comma ke pehle. Nayi wish chahiye to ek line aur
   jod dena (comma ke saath).
   ============================================================ */
const WISH_POOL = [
  'Happy Birthday meri pyaari Didi! ❤️',
  'Aapki smile hamesha aise hi bani rahe.',
  'Life mein aapko woh sab mile jo aap deserve karti ho.',
  'Har naya din aapke liye naye opportunities aur khushiyan lekar aaye.',
  'Keep shining, Didi. You deserve the best!',
  'Smile karti raho, Didi. Aapki happiness bahut important hai. ❤️',
  'May this year bring you countless reasons to smile.',
  'Dream big, keep growing and never stop shining. ✨',
  'Aaj ka din sirf aapka hai, so enjoy every little moment!',
  'You are loved more than words can say, Didi. ❤️',
];
const STAR_WISHES = [
  '⭐ Yeh taara aapke liye ek wish lekar aaya hai: hamesha khush rehna, Didi!',
  '⭐ May your year sparkle as brightly as this star.',
  '⭐ Aapki har manokamna poori ho — yeh taara bol raha hai! ✨',
  '⭐ Keep shining, Didi. The sky looks good on you.',
];
const HEART_WISHES = [
  '💖 Dil se ek hi baat: aap bahut special ho, Didi.',
  '💖 Your happiness matters more than you know.',
  '💖 Hamesha aise hi pyaar se muskurati raho.',
  '💖 Sending you a pocketful of love, Didi.',
];
const GIFT_WISHES = [
  '🎁 Surprise! Aaj ka din sirf aapka hai — enjoy every little moment!',
  '🎁 Is gift mein chhupa hai: ek saal bhara pyaar, hasi aur kamyabi.',
  '🎁 May every day feel like a celebration, Didi.',
  '🎁 Aapke liye ek naya saal, naye sapne aur nayi khushiyan!',
];
const SPECIAL_TEXT = 'Didi, aap sirf meri behen nahi ho — aap meri strength, meri dost aur meri sabse badi motivation ho. Happy Birthday, meri pyaari Didi! ❤️';

function initWishes() {
  let wi = 0;
  const txt = $('#wishCardText');
  const counter = $('#wishCounter');
  function showWish(i) {
    txt.textContent = WISH_POOL[i];
    txt.classList.remove('pop'); void txt.offsetWidth; txt.classList.add('pop');
    counter.textContent = `Wish ${i + 1} of ${WISH_POOL.length}`;
  }
  showWish(0);
  $('#moreWishBtn').addEventListener('click', () => {
    wi = (wi + 1) % WISH_POOL.length;
    showWish(wi);
  });
  const msg = $('#interactiveMsgText');
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  function showMsg(text, burstEl) {
    msg.textContent = text;
    msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop');
    if (burstEl) { burstEl.classList.remove('burst'); void burstEl.offsetWidth; burstEl.classList.add('burst'); }
    launchConfetti(26);
  }
  document.querySelector('.tap-star').addEventListener('click', function () { showMsg(pick(STAR_WISHES), this); });
  document.querySelector('.tap-heart').addEventListener('click', function () { showMsg(pick(HEART_WISHES), this); });
  const giftBtn = $('#giftBtn'), giftWrap = document.querySelector('.gift-wrap');
  giftBtn.addEventListener('click', () => {
    giftWrap.classList.add('open');
    showMsg(pick(GIFT_WISHES), giftBtn);
    setTimeout(() => giftWrap.classList.remove('open'), 1600);
  });
  $('#specialBtn').addEventListener('click', function () {
    showMsg(SPECIAL_TEXT, this);
    launchConfetti(120);
  });
}

/* ---------- gallery + lightbox ---------- */
/* Gallery mein wahi 4 photos dikhengi (photo1..photo4) */
const GALLERY = MEDIA.photos;
let lbIndex = 0;
function buildGallery() {
  const grid = $('#galleryGrid');
  GALLERY.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = 'polaroid reveal';
    btn.type = 'button';
    btn.setAttribute('aria-label', `Open memory photo ${i + 1}: ${item.caption}`);
    btn.innerHTML = `<img src="${item.src}" alt="${item.caption}" loading="lazy"><figcaption>${item.caption}</figcaption>`;
    btn.addEventListener('click', () => openLightbox(i));
    grid.appendChild(btn);
  });
}
function openLightbox(i) {
  lbIndex = (i + GALLERY.length) % GALLERY.length;
  const item = GALLERY[lbIndex];
  $('#lbImg').src = item.src;
  $('#lbImg').alt = item.caption;
  $('#lbCaption').textContent = item.caption;
  $('#lbCounter').textContent = `${lbIndex + 1} / ${GALLERY.length}`;
  $('#lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#lbClose').focus();
}
function closeLightbox() {
  $('#lightbox').hidden = true;
  document.body.style.overflow = '';
}
function initLightbox() {
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => openLightbox(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => openLightbox(lbIndex + 1));
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if ($('#lightbox').hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
  });
  let touchX = null;
  const lb = $('#lightbox');
  lb.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) openLightbox(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
}
initLightbox();

/* ---------- seven letters ---------- */
/* ============================================================
   ★★★ OWNER: LETTERS KE MESSAGES YAHAN LIKHE JAYENGE ★★★
   Har letter ka text "text:" ke quotes ke andar hai.
   Apna message wahan likh dena. Title bhi badal sakte ho.
   ============================================================ */
const LETTERS = [
  { title: 'You Are Special', accent: '✨', text: 'Didi, aapko shayad pata bhi nahi hoga ki aap meri life ka kitna special part ho. Main har baar express nahi kar pata, but aap mere liye genuinely bahut important ho. Bas hamesha aise hi khush rehna. ❤️' },
  { title: 'Your Smile', accent: '😊', text: 'Pata hai Didi, aapki smile hamesha aise hi bani rehni chahiye. Life mein kitni bhi problems aayein, aap kabhi apni happiness lose mat karna. Aap haste hue bahut achhi lagti ho. 😊' },
  { title: 'Your Dreams', accent: '🌟', text: 'Main chahta hoon ki aapke har chhote-bade dreams poore hon. Aap life mein itna aage badho ki ek din khud apni journey dekhkar proud feel karo. Keep shining, Didi! ✨' },
  { title: 'A Little Teasing', accent: '😂', text: 'Waise toh main kabhi-kabhi irritate bhi karta hoon... Lekin iska matlab ye bilkul nahi ki aap special nahi ho. Aakhir chhote bhai ka thoda pareshan karna bhi toh banta hai! 😂❤️' },
  { title: 'Our Bond', accent: '💫', text: 'Time badlega, naye saal aayenge, life mein naye chapters judenge. Lekin kuch relationships ki value kabhi kam nahi hoti. Aap hamesha meri favourite Didi rahogi. ❤️' },
  { title: 'My Wish For You', accent: '🤍', text: 'Bhagwan kare aapki life mein happiness ki kabhi kami na ho. Aapko har woh opportunity mile jiske aap sapne dekhti ho. Aur aapki life beautiful memories se bhari rahe.' },
  { title: 'A Little Request', accent: '🌙', text: 'Didi, ek chhoti si request hai... Kabhi life ki bhaag-daud mein apne is chhote bhai ko bhool mat jaana. Ho sakta hai main har waqt paas na rahun, lekin aapke liye meri good wishes hamesha rahengi. Aap hamesha special rahogi. ❤️' },
];
function splitSentences(text) {
  const parts = text.match(/[^.!?…]+[.!?…]+["')]?|.+$/g) || [text];
  return parts.map(s => s.trim()).filter(Boolean);
}
let letterIdx = 0, letterOpened = false, seenLetters = new Set();
function initLetters() {
  const dotsWrap = $('#letterDots');
  LETTERS.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to letter ${i + 1}`);
    b.addEventListener('click', () => goLetter(i, true));
    dotsWrap.appendChild(b);
  });
  renderLetter(false);
  $('#envelopeBtn').addEventListener('click', openCurrentLetter);
  $('#openLetterBtn').addEventListener('click', openCurrentLetter);
  $('#letterPrevBtn').addEventListener('click', () => goLetter(letterIdx - 1, true));
  $('#letterNextBtn').addEventListener('click', () => {
    if (letterIdx === LETTERS.length - 1) {
      document.querySelector('#finalLetter').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
      toast('Ek aakhri letter aapka intezaar kar raha hai... 🌙');
      return;
    }
    goLetter(letterIdx + 1, true);
  });
}
function renderLetter(openIt) {
  const L = LETTERS[letterIdx];
  $('#letterProgress').textContent = `Letter ${letterIdx + 1} of ${LETTERS.length}`;
  $('#letterTitle').textContent = L.title;
  $('#letterAccent').textContent = L.accent;
  const linesWrap = $('#letterLines');
  linesWrap.innerHTML = '';
  splitSentences(L.text).forEach(s => {
    const p = document.createElement('p');
    p.textContent = s;
    linesWrap.appendChild(p);
  });
  const env = $('#envelope');
  env.classList.toggle('open', openIt);
  const card = $('#letterCard');
  card.classList.remove('show');
  if (openIt) {
    void card.offsetWidth;
    card.classList.add('show');
    const lines = linesWrap.querySelectorAll('p');
    if (REDUCED) lines.forEach(p => p.classList.add('on'));
    else lines.forEach((p, i) => setTimeout(() => p.classList.add('on'), 350 + i * 650));
    seenLetters.add(letterIdx);
  }
  $('#envelopeHint').textContent = openIt ? 'Tap to close & reopen ✨' : 'Tap to open ✨';
  $('#openLetterBtn').textContent = openIt ? 'Read Again 💌' : 'Open Letter 💌';
  $('#letterPrevBtn').disabled = letterIdx === 0;
  $('#letterNextBtn').textContent = letterIdx === LETTERS.length - 1 ? 'Read The Final Letter 🌙' : 'Next Letter →';
  document.querySelectorAll('#letterDots button').forEach((b, i) => {
    b.classList.toggle('active', i === letterIdx);
    b.classList.toggle('seen', seenLetters.has(i) && i !== letterIdx);
  });
  letterOpened = openIt;
}
function openCurrentLetter() {
  renderLetter(true);
  launchConfetti(36);
}
function goLetter(i, openIt) {
  letterIdx = Math.max(0, Math.min(LETTERS.length - 1, i));
  renderLetter(openIt);
}

/* ---------- celebration ---------- */
function initCelebration() {
  const field = $('#heartsField');
  const hearts = ['❤️', '💖', '💗', '✨', '🌸'];
  function spawnHearts(n = 14) {
    if (REDUCED) return;
    for (let i = 0; i < n; i++) {
      const h = document.createElement('span');
      h.className = 'floating-heart';
      h.textContent = hearts[(Math.random() * hearts.length) | 0];
      h.style.left = Math.random() * 96 + '%';
      h.style.fontSize = (14 + Math.random() * 20) + 'px';
      h.style.animationDuration = (4.5 + Math.random() * 3.5) + 's';
      h.style.animationDelay = (Math.random() * 1.5) + 's';
      field.appendChild(h);
      setTimeout(() => h.remove(), 9500);
    }
  }
  const io = new IntersectionObserver((es) => {
    es.forEach(e => { if (e.isIntersecting) { spawnHearts(16); io.disconnect(); } });
  }, { threshold: 0.3 });
  io.observe($('#celebration'));

  $('#confettiBtn').addEventListener('click', () => { launchConfetti(170); spawnHearts(10); });
  $('#replayBtn').addEventListener('click', () => {
    experience.hidden = true;
    revealStarted = false; revealDone = false;
    $('#revealGreeting').classList.remove('show');
    $('#skipRevealBtn').style.display = '';
    if (COUNTDOWN_ENABLED && Date.now() < TARGET_UTC) { gate.hidden = false; countdownScene.hidden = true; }
    else showExperience(true);
    window.scrollTo({ top: 0 });
  });
  $('#beginJourneyBtn').addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#wishes').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
  });
}

/* ---------- boot: decide initial scene ---------- */
(function boot() {
  if (!COUNTDOWN_ENABLED || Date.now() >= TARGET_UTC) {
    gate.hidden = true;
    countdownScene.hidden = true;
    showExperience(true);
  } else {
    gate.hidden = false;
    countdownScene.hidden = true;
    experience.hidden = true;
  }
})();
