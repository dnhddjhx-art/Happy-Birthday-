function goToPage(pageNumber) {
  for (let i = 1; i <= 6; i++) {
    const page = document.getElementById("page-" + i);
    if (page) {
      page.classList.add("hidden");
    }
  }

  const targetPage = document.getElementById("page-" + pageNumber);
  if (targetPage) {
    targetPage.classList.remove("hidden");
  }

  clearPage6Timers();
  if (pageNumber === 6) {
    startPage6Sequence();
  }
}

let isBlown = false;
let lineTimers = [];

function spawnFireworkBurst(centerX, centerY) {
  const layer = document.getElementById("fireworks-layer");
  if (!layer) return;

  const colors = ["#7cc6fe", "#ff8fab", "#ffd166", "#a0e7e5", "#c77dff"];
  const particleCount = 18;

  for (let i = 0; i < particleCount; i++) {
    const spark = document.createElement("span");
    spark.className = "firework-spark";

    const angle = (Math.PI * 2 * i) / particleCount;
    const distance = 55 + Math.random() * 55;
    const dx = Math.cos(angle) * distance + "px";
    const dy = Math.sin(angle) * distance + "px";

    spark.style.left = centerX + "px";
    spark.style.top = centerY + "px";
    spark.style.background = colors[i % colors.length];
    spark.style.setProperty("--dx", dx);
    spark.style.setProperty("--dy", dy);

    layer.appendChild(spark);

    setTimeout(() => {
      spark.remove();
    }, 1000);
  }
}

function triggerFireworks() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  spawnFireworkBurst(w * 0.28, h * 0.32);
  setTimeout(() => spawnFireworkBurst(w * 0.72, h * 0.28), 180);
  setTimeout(() => spawnFireworkBurst(w * 0.5, h * 0.22), 340);
}

function showWishLines() {
  const box = document.getElementById("wish-lines");
  if (!box) return;

  const lines = box.querySelectorAll(".slide-line");
  lineTimers.forEach((id) => clearTimeout(id));
  lineTimers = [];

  lines.forEach((line) => line.classList.remove("show"));
  box.classList.remove("hidden");

  lines.forEach((line, index) => {
    const timer = setTimeout(() => {
      line.classList.add("show");
    }, 220 + index * 260);
    lineTimers.push(timer);
  });
}

function hideWishLines() {
  const box = document.getElementById("wish-lines");
  if (!box) return;

  lineTimers.forEach((id) => clearTimeout(id));
  lineTimers = [];

  const lines = box.querySelectorAll(".slide-line");
  lines.forEach((line) => line.classList.remove("show"));
  box.classList.add("hidden");
}

function blowCandle() {
  const flame = document.getElementById("flame");
  const smoke = document.getElementById("smoke");
  const msg = document.getElementById("candle-msg");
  const btn = document.getElementById("blow-btn");

  if (!isBlown) {
    flame.classList.add("hidden");
    smoke.classList.remove("hidden");
    msg.textContent = "คำอธิฐานจะเป็นจริงสาธุ!";
    btn.textContent = "จุดเทียนอีกครั้ง";
    triggerFireworks();
    showWishLines();
    isBlown = true;
    celebrateActiveCard();
  } else {
    flame.classList.remove("hidden");
    smoke.classList.add("hidden");
    msg.textContent = "หลับตาอธิษฐานในใจ แล้วกดปุ่มเป่าเทียนนะ";
    btn.textContent = "เป่าเทียน";
    hideWishLines();
    isBlown = false;
  }
}

const floatingSymbols = ["🩵", "🩷", "✨", "🎈", "♡"];

function spawnFloatingItem() {
  const layer = document.getElementById("floating-layer");
  if (!layer) return;

  const item = document.createElement("span");
  item.className = "floating-item";
  item.textContent =
    floatingSymbols[Math.floor(Math.random() * floatingSymbols.length)];

  const leftPercent = 6 + Math.random() * 88;
  const duration = 5.5 + Math.random() * 4.5;
  const size = 0.95 + Math.random() * 0.65;

  item.style.left = leftPercent + "%";
  item.style.fontSize = size + "rem";
  item.style.animationDuration = duration + "s";

  layer.appendChild(item);

  setTimeout(() => {
    item.remove();
  }, duration * 1000 + 200);
}

setInterval(spawnFloatingItem, 1300);

function celebrateActiveCard() {
  const activeCard = document.querySelector(".card:not(.hidden)");
  if (!activeCard) return;

  activeCard.classList.remove("celebrate");
  void activeCard.offsetWidth;
  activeCard.classList.add("celebrate");
}

function burstHeartSpark(x, y) {
  const layer = document.getElementById("fireworks-layer");
  if (!layer) return;

  const symbols = ["🩵", "✨", "🩷", "🎉"];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement("span");
    el.className = "firework-spark";
    el.textContent = symbols[i % symbols.length];
    el.style.background = "transparent";
    el.style.width = "auto";
    el.style.height = "auto";
    el.style.fontSize = "1rem";

    const angle = (Math.PI * 2 * i) / 8;
    const dist = 42 + Math.random() * 38;
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");

    layer.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const closingNote = document.querySelector(".closing-note");
  if (closingNote) {
    closingNote.style.cursor = "pointer";
    closingNote.addEventListener("click", (e) => {
      burstHeartSpark(e.clientX, e.clientY);
    });
  }
});



let page6Timers = [];
let page6FireworkInterval = null;

function clearPage6Timers() {
  page6Timers.forEach((id) => clearTimeout(id));
  page6Timers = [];
  if (page6FireworkInterval) {
    clearInterval(page6FireworkInterval);
    page6FireworkInterval = null;
  }
}

function spawnPage6BurstNearText() {
  const layer = document.getElementById("page6-fireworks");
  const textWrap = document.getElementById("hbd-floating-text");
  const stage = document.getElementById("countdown-stage");
  if (!layer || !textWrap || !stage) return;

  const stageRect = stage.getBoundingClientRect();
  const textRect = textWrap.getBoundingClientRect();

  // ยิงพลุหลายจุดรอบกล่องข้อความและบนหน้าจอให้แตกกระจายเยอะขึ้น
  const burstCount = 4;
  const colors = ["#ff69b4", "#ff9f1c", "#ffd166", "#7cc6fe", "#ff4d6d", "#c77dff", "#80ffdb"];

  for (let b = 0; b < burstCount; b++) {
    const cx =
      textRect.left -
      stageRect.left +
      textRect.width * (0.05 + Math.random() * 0.9);
    const cy =
      textRect.top -
      stageRect.top +
      textRect.height * (-0.35 + Math.random() * 1.7);

    const particleCount = 26;

    for (let i = 0; i < particleCount; i++) {
      const spark = document.createElement("span");
      spark.className = "page6-spark";
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 6 + Math.random() * 6;

      spark.style.width = size + "px";
      spark.style.height = size + "px";
      spark.style.background = color;
      spark.style.boxShadow = `0 0 10px ${color}, 0 0 18px ${color}`;

      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.4;
      const dist = 35 + Math.random() * 75;

      spark.style.left = cx + "px";
      spark.style.top = cy + "px";
      spark.style.setProperty("--px", Math.cos(angle) * dist + "px");
      spark.style.setProperty("--py", Math.sin(angle) * dist + "px");

      layer.appendChild(spark);
      setTimeout(() => spark.remove(), 1100);
    }
  }
}

function startPage6Sequence() {
  clearPage6Timers();

  const textWrap = document.getElementById("hbd-floating-text");
  const typeTarget = document.getElementById("hbd-typewriter-text");
  const layer = document.getElementById("page6-fireworks");
  if (!textWrap || !typeTarget) return;

  const fullMessage = "Happy Birthday to YINMY";
  const charDelayMs = 120;

  if (layer) layer.innerHTML = "";
  typeTarget.innerHTML = "";
  textWrap.classList.remove("hidden");

  // สร้างแต่ละตัวอักษรเป็น span แล้วค่อย ๆ เผยทีละตัว
  const chars = Array.from(fullMessage);
  chars.forEach((ch, idx) => {
    const span = document.createElement("span");
    span.className = "hbd-char";
    span.textContent = ch === " " ? "\u00A0" : ch;
    typeTarget.appendChild(span);

    const showTimer = setTimeout(() => {
      span.classList.add("visible");
    }, idx * charDelayMs);
    page6Timers.push(showTimer);
  });

  const totalTypingMs = chars.length * charDelayMs;

  // จุดพลุชุดใหญ่ตั้งแต่เริ่มเผยตัวหนังสือและรัวต่อเนื่องให้แตกเยอะ ๆ
  spawnPage6BurstNearText();
  page6FireworkInterval = setInterval(spawnPage6BurstNearText, 240);

  const stopFireworksTimer = setTimeout(() => {
    if (page6FireworkInterval) {
      clearInterval(page6FireworkInterval);
      page6FireworkInterval = null;
    }
  }, totalTypingMs + 4500);

  page6Timers.push(stopFireworksTimer);
}
