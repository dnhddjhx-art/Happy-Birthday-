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

function 
