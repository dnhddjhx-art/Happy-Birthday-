function goToPage(pageNumber) {
  // ซ่อนทุกหน้าก่อน (หน้า 1 ถึง 5)
  for (let i = 1; i <= 6; i++) {
    const page = document.getElementById("page-" + i);
    if (page) {
      page.classList.add("hidden");
    }
  }

  // แสดงเฉพาะหน้าที่เลือก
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
    // ดับไฟ ปล่อยควัน จุดพลุ และเลื่อนข้อความ 4 บรรทัดลงมา
    flame.classList.add("hidden");
    smoke.classList.remove("hidden");
    msg.textContent = "คำอธิฐานจะเป็นจริงสาธุ!";
    btn.textContent = "จุดเทียนอีกครั้ง";
    triggerFireworks();
    showWishLines();
    isBlown = true;
        celebrateActiveCard();
  } else {
    // จุดไฟใหม่และซ่อนข้อความที่เลื่อนลงมา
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

// เริ่มปล่อยลูกเล่นลอยเบา ๆ ทุก ~1.3 วินาที
setInterval(spawnFloatingItem, 1300);

function celebrateActiveCard() {
  const activeCard = document.querySelector(".card:not(.hidden)");
  if (!activeCard) return;

  activeCard.classList.remove("celebrate");
  void activeCard.offsetWidth;
  activeCard.classList.add("celebrate");
}function burstHeartSpark(x, y) {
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

  // ตำแหน่งจุดระเบิดพลุรอบ ๆ ตัวหนังสือที่กำลังลอย
  const cx =
    textRect.left -
    stageRect.left +
    textRect.width * (0.2 + Math.random() * 0.6);
  const cy =
    textRect.top -
    stageRect.top +
    textRect.height * (0.2 + Math.random() * 0.6);

  const colors = ["#ff69b4", "#ff9f1c", "#ffd166", "#7cc6fe", "#ff4d6d"];
  const count = 14;

  for (let i = 0; i < count; i++) {
    const spark = document.createElement("span");
    spark.className = "page6-spark";
    const color = colors[Math.floor(Math.random() * colors.length)];
    spark.style.background = color;
    spark.style.boxShadow = `0 0 8px ${color}`;

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const dist = 24 + Math.random() * 34;

    spark.style.left = cx + "px";
    spark.style.top = cy + "px";
    spark.style.setProperty("--px", Math.cos(angle) * dist + "px");
    spark.style.setProperty("--py", Math.sin(angle) * dist + "px");

    layer.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  }
}

function startPage6Sequence() {
  clearPage6Timers();

  const numEl = document.getElementById("countdown-number");
  const textWrap = document.getElementById("hbd-floating-text");
  const layer = document.getElementById("page6-fireworks");
  if (!numEl || !textWrap) return;

  if (layer) layer.innerHTML = "";
  textWrap.classList.add("hidden");
  textWrap.classList.remove("fly-away-out");
  numEl.classList.remove("hidden");

  const counts = ["5", "4", "3", "2", "1"];
  counts.forEach((val, idx) => {
    const t = setTimeout(() => {
      numEl.textContent = val;
      numEl.style.animation = "none";
      void numEl.offsetWidth;
      numEl.style.animation = "countPop 0.85s ease";
    }, idx * 800);
    page6Timers.push(t);
  });

  const flyDurationMs = 4200;

  const revealAndFlyTimer = setTimeout(() => {
    numEl.classList.add("hidden");
    textWrap.classList.remove("hidden");
    void textWrap.offsetWidth;
    textWrap.classList.add("fly-away-out");

    // เริ่มยิงพลุแตกตลอดเวลาที่ตัวหนังสือลอย
    spawnPage6BurstNearText();
    page6FireworkInterval = setInterval(spawnPage6BurstNearText, 360);
  }, counts.length * 800);

  // เมื่อตัวหนังสือลอยพ้นออกไปจนหมด ให้หยุดพลุ
  const stopFireworksTimer = setTimeout(() => {
    if (page6FireworkInterval) {
      clearInterval(page6FireworkInterval);
      page6FireworkInterval = null;
    }
    textWrap.classList.add("hidden");
    textWrap.classList.remove("fly-away-out");
  }, counts.length * 800 + flyDurationMs);

  page6Timers.push(revealAndFlyTimer, stopFireworksTimer);


document.addEventListener("DOMContentLoaded", () => {
  const targetText = "Happy Yinmy Day";

  // 1) ลองหา element ที่มีข้อความเดิม "for jean" หรือ "Jean" ก่อน
  const candidates = document.querySelectorAll("div, span, p, a, h1, h2, h3, h4, badge");
  let replaced = false;

  candidates.forEach((el) => {
    // ข้าม element ที่มีลูกซ้อนเยอะเกินไป เพื่อไม่ให้ทับทั้งหน้า
    if (el.children.length === 0 && /for jean|jean/i.test(el.textContent)) {
      el.textContent = targetText;
      replaced = true;
    }
  });

  // 2) ถ้ายังไม่เจอเลย ให้สร้างป้าย Happy Day ไว้ด้านบนสุดของการ์ดที่แสดงอยู่
  if (!replaced) {
    const activeCard = document.querySelector(".card:not(.hidden)") || document.querySelector(".card");
    if (activeCard && !document.getElementById("custom-happy-day-badge")) {
      const badge = document.createElement("div");
      badge.id = "custom-happy-day-badge";
      badge.textContent = targetText;
      badge.style.cssText = [
        "display: inline-block",
        "padding: 6px 16px",
        "margin-bottom: 10px",
        "border-radius: 999px",
        "font-size: 0.9rem",
        "font-weight: 600",
        "color: #ffffff",
        "background: linear-gradient(90deg, #ff8fab, #7cc6fe)"
      ].join(";");
      activeCard.prepend(badge);
    }
  }
});
