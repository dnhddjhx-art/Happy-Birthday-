function goToPage(pageNumber) {
  // ซ่อนทุกหน้าก่อน (หน้า 1 ถึง 4)
  for (let i = 1; i <= 4; i++) {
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
}
let isBlown = false;

function blowCandle() {
  const flame = document.getElementById("flame");
  const smoke = document.getElementById("smoke");
  const msg = document.getElementById("candle-msg");
  const btn = document.getElementById("blow-btn");

  if (!isBlown) {
    // ดับไฟและปล่อยควัน
    flame.classList.add("hidden");
    smoke.classList.remove("hidden");
    msg.textContent = "คำอธิฐานจะเป็นจริงสาธุ!";
    btn.textContent = "จุดเทียนอีกครั้ง";
    isBlown = true;
  } else {
    // จุดไฟใหม่เผื่ออยากเป่าอีกรอบ
    flame.classList.remove("hidden");
    smoke.classList.add("hidden");
    msg.textContent = "หลับตาอธิษฐานในใจ แล้วกดปุ่มเป่าเทียนนะ";
    btn.textContent = "เป่าเทียน";
    isBlown = false;
  }
}
