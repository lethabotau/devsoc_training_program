let clickCount = 0;
let isClickerInitialised = false;

let activeBouncers = [];
let isAnimationRunning = false;
let lastFrameTimeMs = null;

const clickerItems = [
  { id: "obj1", price: 5,  image: "meimei.jpg", spawned: false },
  { id: "obj2", price: 10, image: "tuff-baby.jpg", spawned: false },
];

function initClickerOnce() {
  if (isClickerInitialised) return;
  isClickerInitialised = true;

  const mainButton = document.getElementById("main-button");
  const countDisplay = document.getElementById("button-count");

  if (!mainButton || !countDisplay) return;

  mainButton.addEventListener("click", () => {
    clickCount++;
    countDisplay.textContent = String(clickCount);
    countDisplay.style.visibility = "visible";
    unlockItemsIfNeeded(clickCount);
  });
}

function resetClickerUI() {
  const itemList = document.getElementById("item-list-container");
  if (itemList) itemList.innerHTML = "";

  for (const item of clickerItems) {
    item.spawned = false;
  }

  const moversLayer = document.getElementById("movers-layer");
  if (moversLayer) moversLayer.innerHTML = "";

  activeBouncers = [];
  isAnimationRunning = false;
  lastFrameTimeMs = null;
}

function unlockItemsIfNeeded(currentCount) {
  for (const item of clickerItems) {
    if (!item.spawned && currentCount >= item.price) {
      spawnItemButton(item);
      item.spawned = true;
    }
  }
}

function spawnItemButton(item) {
  const itemList = document.getElementById("item-list-container");
  if (!itemList) return;

  if (document.getElementById(item.id)) return;

  const button = document.createElement("button");
  button.className = "item-button";
  button.id = item.id;

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.id;

  button.appendChild(image);
  button.addEventListener("click", () => spawnBouncer(item.image));

  itemList.appendChild(button);
}

function spawnBouncer(imageSrc) {
  const moversLayer = document.getElementById("movers-layer");
  if (!moversLayer) return;

  const element = document.createElement("img");
  element.src = imageSrc;

  element.style.position = "absolute";
  element.style.width = "180px";
  element.style.height = "180px";
  element.style.objectFit = "contain";
  element.style.userSelect = "none";

  const size = 180;

  const startX = Math.random() * Math.max(0, window.innerWidth - size);
  const startY = Math.random() * Math.max(0, window.innerHeight - size);

  const speed = 220;
  const velocityX = (Math.random() < 0.5 ? 1 : -1) * speed;
  const velocityY = (Math.random() < 0.5 ? 1 : -1) * speed;

  const bouncer = {
    element,
    x: startX,
    y: startY,
    vx: velocityX,
    vy: velocityY,
    width: size,
    height: size,
  };

  moversLayer.appendChild(element);
  activeBouncers.push(bouncer);

  applyBouncerPosition(bouncer);

  if (!isAnimationRunning) {
    isAnimationRunning = true;
    lastFrameTimeMs = null;
    requestAnimationFrame(animationLoop);
  }
}

function applyBouncerPosition(bouncer) {
  bouncer.element.style.left = `${bouncer.x}px`;
  bouncer.element.style.top = `${bouncer.y}px`;
}

function animationLoop(timestampMs) {
  if (!isAnimationRunning) return;

  if (lastFrameTimeMs === null) {
    lastFrameTimeMs = timestampMs;
  }

  const deltaSeconds = (timestampMs - lastFrameTimeMs) / 1000;
  lastFrameTimeMs = timestampMs;

  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  for (const bouncer of activeBouncers) {
    bouncer.x += bouncer.vx * deltaSeconds;
    bouncer.y += bouncer.vy * deltaSeconds;

    if (bouncer.x <= 0) {
      bouncer.x = 0;
      bouncer.vx = Math.abs(bouncer.vx);
    } else if (bouncer.x + bouncer.width >= viewportWidth) {
      bouncer.x = viewportWidth - bouncer.width;
      bouncer.vx = -Math.abs(bouncer.vx);
    }

    if (bouncer.y <= 0) {
      bouncer.y = 0;
      bouncer.vy = Math.abs(bouncer.vy);
    } else if (bouncer.y + bouncer.height >= viewportHeight) {
      bouncer.y = viewportHeight - bouncer.height;
      bouncer.vy = -Math.abs(bouncer.vy);
    }

    applyBouncerPosition(bouncer);
  }

  if (activeBouncers.length === 0) {
    isAnimationRunning = false;
    lastFrameTimeMs = null;
    return;
  }

  requestAnimationFrame(animationLoop);
}

function onTimeChanged(timeString) {
    if (timeString === "3pm") {
        initClickerOnce();
        resetClickerUI();
        unlockItemsIfNeeded(clickCount);
    }
    if (timeString === "9pm") {
        initYesNoOnce();
    }
}
///////////yes/no thingy////////////////////

let isYesNoInitialised = false;

function initYesNoOnce() {
    if (isYesNoInitialised) return;
    isYesNoInitialised = true;
  
    const arena = document.getElementById("yesNoArena");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const canvas = document.getElementById("confettiCanvas");
  
    if (!arena || !yesBtn || !noBtn || !canvas) return;
  
    // ywes
    yesBtn.addEventListener("click", () => {
        const r = yesBtn.getBoundingClientRect();
        const originX = r.left + r.width / 2;
        const originY = r.top + r.height / 2;
        fireConfetti(canvas, 1200, originX, originY);
    });
  
    //no
    let x = 0, y = 0;
    let tx = 0, ty = 0;
  
    function clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
  
    function placeInitialNo() {
      const r = arena.getBoundingClientRect();
      const nb = noBtn.getBoundingClientRect();

      x = (nb.left + nb.width / 2) - r.left;
      y = (nb.top + nb.height / 2) - r.top;
      tx = x;
      ty = y;
    
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
      noBtn.style.transform = "translate(-50%, -50%)";
      noBtn.style.right = "auto";
    }
  
    function animate() {
      x += (tx - x) * 0.12;   // easing factor
      y += (ty - y) * 0.12;
  
      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;
  
      requestAnimationFrame(animate);
    }
  
    function flee(mx, my) {
      const r = arena.getBoundingClientRect();
      const btn = noBtn.getBoundingClientRect();
  
      const dx = x - mx;
      const dy = y - my;
      const len = Math.hypot(dx, dy) || 1;
  
      const push = 300;
  
      tx = x + (dx / len) * push;
      ty = y + (dy / len) * push;
  
      const padX = btn.width / 2 + 20;
      const padY = btn.height / 2 + 20;
  
      tx = clamp(tx, padX, r.width - padX);
      ty = clamp(ty, padY, r.height - padY);
    }
  
    arena.addEventListener("pointermove", (e) => {
        const r = arena.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
      
        const dist = Math.hypot(mx - x, my - y);
      
    
        if (dist < 520) flee(mx, my);
      
        
        if (dist < 220) {
          const oldPush = 300;
          const extraPush = 520; 
          const dx = x - mx;
          const dy = y - my;
          const len = Math.hypot(dx, dy) || 1;
      
          const r2 = arena.getBoundingClientRect();
          const btn = noBtn.getBoundingClientRect();
          const padX = btn.width / 2 + 20;
          const padY = btn.height / 2 + 20;
      
          tx = x + (dx / len) * (oldPush + extraPush);
          ty = y + (dy / len) * (oldPush + extraPush);
      
          tx = clamp(tx, padX, r2.width - padX);
          ty = clamp(ty, padY, r2.height - padY);
        }
    });
      
  
    noBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const r = arena.getBoundingClientRect();
      flee(e.clientX - r.left, e.clientY - r.top);
    });

    noBtn.addEventListener("pointerenter", (e) => {
        const r = arena.getBoundingClientRect();
        flee(e.clientX - r.left, e.clientY - r.top);
    });
  
    noBtn.addEventListener("focus", () => {
      const r = arena.getBoundingClientRect();
      flee(r.width * 0.2, r.height * 0.5);
    });
  
    placeInitialNo();
    animate();
}
function resizeConfettiCanvas(canvas) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }
  
  function fireConfetti(canvas, durationMs = 1000, originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
    const ctx = resizeConfettiCanvas(canvas);
    const particles = [];
  
    const count = 120;

  
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 180 + Math.random() * 380;
  
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 220,
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 10,
        life: durationMs,
        age: 0,
        color: `hsl(${Math.floor(Math.random() * 360)}, 90%, 60%)`,
      });
    }
  
    let last = null;
    const gravity = 720;
  
    function frame(t) {
      if (last === null) last = t;
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
  
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  
      for (const p of particles) {
        p.age += dt * 1000;
        p.vy += gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
  
        const alpha = Math.max(0, 1 - p.age / p.life);
  
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
  
      const alive = particles.some((p) => p.age < p.life);
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  
    requestAnimationFrame(frame);
  }
  
  window.addEventListener("resize", () => {
    const canvas = document.getElementById("confettiCanvas");
    if (canvas) resizeConfettiCanvas(canvas);
});
  