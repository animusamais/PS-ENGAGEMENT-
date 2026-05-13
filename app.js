/* ============================================
   ROYAL ENGAGEMENT — APP.JS
   Active Theory-inspired: Subtle 3D, Rising Particles
   ============================================ */

// ==========================================
// 1. ENTER EXPERIENCE
// ==========================================
const enterBtn = document.getElementById('enter-btn');
const enterOverlay = document.getElementById('enter-overlay');
const floatingNav = document.getElementById('floating-nav');
const bgMusic = document.getElementById('bg-music');
const soundToggle = document.getElementById('sound-toggle');

// Volume starts subtle
bgMusic.volume = 0.25;

enterBtn.addEventListener('click', () => {
  enterOverlay.classList.add('hidden');
  document.body.style.overflowY = 'auto';
  floatingNav.classList.add('visible');
  soundToggle.classList.add('visible');
  bgMusic.play().catch(() => console.log('Autoplay blocked — user can tap sound toggle'));
});

// Sound toggle (like Active Theory)
let isMuted = false;
soundToggle.addEventListener('click', () => {
  isMuted = !isMuted;
  bgMusic.muted = isMuted;
  soundToggle.textContent = isMuted ? '🔇' : '♫';
  soundToggle.classList.toggle('muted', isMuted);
});

// ==========================================
// 2. RISING PARTICLE SYSTEM (Royal Blue + Gold)
//    Inspired by Active Theory — bottom to top
// ==========================================
const particleCanvas = document.getElementById('particle-canvas');
const pCtx = particleCanvas.getContext('2d');
let particles = [];

function resizeParticleCanvas() {
  particleCanvas.width = window.innerWidth;
  particleCanvas.height = window.innerHeight;
}
resizeParticleCanvas();

class Particle {
  constructor() {
    this.reset();
    // Start at random Y so they don't all spawn at bottom at once
    this.y = Math.random() * particleCanvas.height;
  }
  reset() {
    this.x = Math.random() * particleCanvas.width;
    this.y = particleCanvas.height + Math.random() * 40;
    this.size = Math.random() * 2.5 + 0.5;
    this.speedY = Math.random() * 0.6 + 0.15;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4 + 0.1;
    // Mix of royal blue and gold particles
    this.isGold = Math.random() > 0.55;
    this.wobbleAmplitude = Math.random() * 0.8;
    this.wobbleSpeed = Math.random() * 0.02 + 0.005;
    this.wobbleOffset = Math.random() * Math.PI * 2;
    this.life = 0;
  }
  update(time) {
    this.life++;
    this.y -= this.speedY;
    this.x += this.speedX + Math.sin(time * this.wobbleSpeed + this.wobbleOffset) * this.wobbleAmplitude * 0.3;
    // Fade in at bottom, fade out at top
    const normalizedY = 1 - (this.y / particleCanvas.height);
    if (normalizedY < 0.15) {
      this.currentOpacity = this.opacity * (normalizedY / 0.15);
    } else if (normalizedY > 0.85) {
      this.currentOpacity = this.opacity * ((1 - normalizedY) / 0.15);
    } else {
      this.currentOpacity = this.opacity;
    }
    if (this.y < -10) this.reset();
  }
  draw() {
    if (this.isGold) {
      pCtx.fillStyle = `rgba(201, 168, 76, ${this.currentOpacity})`;
    } else {
      pCtx.fillStyle = `rgba(60, 90, 160, ${this.currentOpacity * 0.7})`;
    }
    pCtx.beginPath();
    pCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    pCtx.fill();
  }
}

// Create particles — density based on screen size
function initParticles() {
  const count = Math.floor((window.innerWidth * window.innerHeight) / 8000);
  particles = [];
  for (let i = 0; i < Math.min(count, 200); i++) {
    particles.push(new Particle());
  }
}
initParticles();

let particleTime = 0;
function animateParticles() {
  requestAnimationFrame(animateParticles);
  particleTime++;
  pCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
  particles.forEach(p => {
    p.update(particleTime);
    p.draw();
  });
}
animateParticles();

// ==========================================
// 3. THREE.JS SCENE (Subtle, ambient ring)
// ==========================================
gsap.registerPlugin(ScrollTrigger);

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
container.appendChild(renderer.domElement);

// Subtle lighting — not overpowering
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const keyLight = new THREE.DirectionalLight(0xfff5d6, 1.5);
keyLight.position.set(4, 5, 5);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0xE5C870, 1.5, 12);
rimLight.position.set(-2, 1, 3);
scene.add(rimLight);

// Stars — fewer, subtler
const starsGeo = new THREE.BufferGeometry();
const starsCount = 2500;
const posArr = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount * 3; i++) posArr[i] = (Math.random() - 0.5) * 80;
starsGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
const starsMat = new THREE.PointsMaterial({ size: 0.03, color: 0xffffff, transparent: true, opacity: 0.4 });
const stars = new THREE.Points(starsGeo, starsMat);
scene.add(stars);

// ==========================================
// 4. KOHINOOR RING — Smaller, Subtler
// ==========================================
const ringGroup = new THREE.Group();
scene.add(ringGroup);

// SCALE: 0.55 — ring is now ambient, part of the design, not the whole thing
const RING_SCALE = 0.55;

const goldMat = new THREE.MeshStandardMaterial({ color: 0xE5C870, metalness: 1, roughness: 0.08 });
const diamondMat = new THREE.MeshStandardMaterial({
  color: 0xffffff, metalness: 0.1, roughness: 0.0,
  emissive: 0xaaccff, emissiveIntensity: 0.5, transparent: true, opacity: 0.9
});
const smallDiamondMat = new THREE.MeshStandardMaterial({
  color: 0xffffff, metalness: 0.3, roughness: 0.05,
  emissive: 0xddffff, emissiveIntensity: 0.4
});

const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.22, 64, 128), goldMat);
ringGroup.add(band);

const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.25, 0.2, 6), goldMat);
basket.position.y = 1.1;
ringGroup.add(basket);

const mainGem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.38, 1), diamondMat);
mainGem.position.y = 1.32;
mainGem.scale.y = 0.55;
ringGroup.add(mainGem);

// Halo
for (let i = 0; i < 16; i++) {
  const a = (i / 16) * Math.PI * 2;
  const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), smallDiamondMat);
  d.position.set(Math.cos(a) * 0.48, 1.22, Math.sin(a) * 0.48);
  ringGroup.add(d);
}

ringGroup.scale.set(RING_SCALE, RING_SCALE, RING_SCALE);
ringGroup.rotation.x = 0.4;
ringGroup.position.set(2.2, -0.2, -1); // Start off to the side, ambient

// ==========================================
// 5. RING SCROLL ANIMATIONS — SLOW, SUBTLE
//    Ring drifts gently, never taking over
// ==========================================

// Hero → Bride: Ring slowly slides from right to far right
gsap.to(ringGroup.position, {
  x: 2.8, y: 0, z: -1.5, ease: "none",
  scrollTrigger: { trigger: "#p2", start: "top bottom", end: "top top", scrub: 2 }
});
gsap.to(ringGroup.rotation, {
  y: Math.PI * 0.8, ease: "none",
  scrollTrigger: { trigger: "#p2", start: "top bottom", end: "top top", scrub: 2 }
});

// Bride → Groom: Ring drifts to the left side
gsap.to(ringGroup.position, {
  x: -2.5, z: -1, ease: "none",
  scrollTrigger: { trigger: "#p3", start: "top bottom", end: "top top", scrub: 2 }
});
gsap.to(ringGroup.rotation, {
  y: Math.PI * 1.6, ease: "none",
  scrollTrigger: { trigger: "#p3", start: "top bottom", end: "top top", scrub: 2 }
});

// Groom → Details: Ring centers and pulls back
gsap.to(ringGroup.position, {
  x: 0, y: 0.8, z: -3, ease: "none",
  scrollTrigger: { trigger: "#p4", start: "top bottom", end: "top top", scrub: 2 }
});
gsap.to(ringGroup.rotation, {
  y: Math.PI * 2.4, x: 0.8, ease: "none",
  scrollTrigger: { trigger: "#p4", start: "top bottom", end: "top top", scrub: 2 }
});

// Details → Scratch: Ring fades up and away
gsap.to(ringGroup.position, {
  y: 6, ease: "power1.in",
  scrollTrigger: { trigger: "#p5", start: "top bottom", end: "top center", scrub: 2 }
});

// ==========================================
// 6. PHOTO CAROUSEL
// ==========================================
const carouselGroup = new THREE.Group();
scene.add(carouselGroup);
carouselGroup.position.set(0, -20, -4);
carouselGroup.rotation.x = 0.08;

const textureLoader = new THREE.TextureLoader();
const photoUrls = [
  'photos/1.png', 'photos/2.png', 'photos/3.png', 'photos/4.png',
  'photos/5.png', 'photos/6.png', 'photos/7.png', 'photos/8.png'
];
const wheelRadius = 3.8;
for (let i = 0; i < 8; i++) {
  const tex = textureLoader.load(photoUrls[i]);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5 * (4 / 3)), mat);
  const angle = (i / 8) * Math.PI * 2;
  mesh.position.set(Math.cos(angle) * wheelRadius, 0, Math.sin(angle) * wheelRadius);
  mesh.rotation.y = -angle + Math.PI / 2;
  carouselGroup.add(mesh);
}

gsap.to(carouselGroup.position, {
  y: -0.5, ease: "back.out(1)",
  scrollTrigger: { trigger: "#p8", start: "top bottom", end: "top top", scrub: 1 }
});

// Drag/touch to spin
let isDragging = false, prevX = 0, carouselVel = 0.002;
container.addEventListener('mousedown', e => { isDragging = true; prevX = e.clientX; });
window.addEventListener('mousemove', e => { if (isDragging) { carouselVel = (e.clientX - prevX) * 0.0006; prevX = e.clientX; } });
window.addEventListener('mouseup', () => isDragging = false);
container.addEventListener('touchstart', e => { isDragging = true; prevX = e.touches[0].clientX; }, { passive: true });
window.addEventListener('touchmove', e => { if (isDragging) { carouselVel = (e.touches[0].clientX - prevX) * 0.0006; prevX = e.touches[0].clientX; } }, { passive: true });
window.addEventListener('touchend', () => isDragging = false);

// ==========================================
// 7. ANIMATION LOOP
// ==========================================
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  // Very gentle float — barely noticeable, like Active Theory
  ringGroup.position.y += Math.sin(t * 1.0) * 0.0008;
  mainGem.rotation.y = t * 0.3;
  stars.rotation.y += 0.00015;

  carouselGroup.rotation.y += carouselVel;
  if (!isDragging) carouselVel = THREE.MathUtils.lerp(carouselVel, 0.002, 0.02);

  renderer.render(scene, camera);
}
animate();

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  resizeParticleCanvas();
  initParticles();
});

// ==========================================
// 8. SCRATCH CARD
// ==========================================
(function initScratchCard() {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function setupCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#8B6914');
    grad.addColorStop(0.3, '#C9A84C');
    grad.addColorStop(0.7, '#E5C870');
    grad.addColorStop(1, '#8B6914');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(10,10,10,0.35)';
    ctx.font = '500 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦  SCRATCH HERE  ✦', canvas.width / 2, canvas.height / 2 + 4);
  }
  setupCanvas();

  let isScratching = false;
  function scratch(x, y) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }
  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: cx - r.left, y: cy - r.top };
  }

  canvas.addEventListener('mousedown', e => { isScratching = true; scratch(getPos(e).x, getPos(e).y); });
  canvas.addEventListener('mousemove', e => { if (isScratching) scratch(getPos(e).x, getPos(e).y); });
  canvas.addEventListener('mouseup', () => isScratching = false);
  canvas.addEventListener('mouseleave', () => isScratching = false);
  canvas.addEventListener('touchstart', e => { e.preventDefault(); isScratching = true; scratch(getPos(e).x, getPos(e).y); }, { passive: false });
  canvas.addEventListener('touchmove', e => { e.preventDefault(); if (isScratching) scratch(getPos(e).x, getPos(e).y); }, { passive: false });
  canvas.addEventListener('touchend', () => isScratching = false);
})();

// ==========================================
// 9. MEMORY MATCHING GAME
// ==========================================
(function initMemoryGame() {
  const board = document.getElementById('game-board');
  const moveCounter = document.getElementById('move-count');
  const resetBtn = document.getElementById('game-reset');
  const winMsg = document.getElementById('game-win');
  if (!board) return;

  const emojis = ['💍', '💎', '❤️', '🌹', '✨', '🕊️', '🎊', '💐'];
  let cards = [], flippedCards = [], matchedPairs = 0, moves = 0, lockBoard = false;

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function createBoard() {
    board.innerHTML = '';
    flippedCards = []; matchedPairs = 0; moves = 0; lockBoard = false;
    moveCounter.textContent = '0';
    winMsg.classList.add('hidden');

    const pairs = shuffle([...emojis, ...emojis]);
    cards = pairs.map((emoji) => {
      const card = document.createElement('div');
      card.className = 'game-card';
      card.dataset.emoji = emoji;
      card.innerHTML = `
        <div class="game-card-inner">
          <div class="game-card-front">💍</div>
          <div class="game-card-back">${emoji}</div>
        </div>`;
      card.addEventListener('click', () => flipCard(card));
      board.appendChild(card);
      return card;
    });
  }

  function flipCard(card) {
    if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;
    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      moveCounter.textContent = moves;
      lockBoard = true;
      const [a, b] = flippedCards;
      if (a.dataset.emoji === b.dataset.emoji) {
        a.classList.add('matched');
        b.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        lockBoard = false;
        if (matchedPairs === emojis.length) {
          setTimeout(() => winMsg.classList.remove('hidden'), 500);
        }
      } else {
        setTimeout(() => {
          a.classList.remove('flipped');
          b.classList.remove('flipped');
          flippedCards = [];
          lockBoard = false;
        }, 800);
      }
    }
  }

  resetBtn.addEventListener('click', createBoard);
  createBoard();
})();

// ==========================================
// 10. RSVP FORM → GOOGLE SHEETS
// ==========================================
(function initRSVP() {
  const form = document.getElementById('rsvp-form');
  const successMsg = document.getElementById('rsvp-success');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
      name: document.getElementById('rsvp-name').value,
      phone: document.getElementById('rsvp-phone').value,
      guests: document.getElementById('rsvp-guests').value,
      attending: document.getElementById('rsvp-attend').value,
      message: document.getElementById('rsvp-message').value,
      timestamp: new Date().toISOString()
    };

    // Replace with your Google Apps Script Web App URL
    const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';

    if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      console.log('RSVP Data:', data);
      form.classList.add('hidden');
      successMsg.classList.remove('hidden');
      return;
    }

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      form.classList.add('hidden');
      successMsg.classList.remove('hidden');
    } catch (err) {
      console.error('RSVP error:', err);
      form.classList.add('hidden');
      successMsg.classList.remove('hidden');
    }
  });
})();
