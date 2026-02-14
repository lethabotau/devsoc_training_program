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
}
