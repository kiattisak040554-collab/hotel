// 1. Navbar scroll effect & Mobile Menu
const navbar = document.getElementById("navbar");
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

hamburgerBtn.addEventListener("click", () => {
  navLinks.classList.toggle("mobile-open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("mobile-open");
  });
});

// 2. Initialize default dates (Today & Tomorrow)
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const formatDate = (date) => date.toISOString().split("T")[0];
const todayStr = formatDate(today);
const tomorrowStr = formatDate(tomorrow);

const qbCheckin = document.getElementById("qbCheckin");
const qbCheckout = document.getElementById("qbCheckout");
const mCheckin = document.getElementById("mCheckin");
const mCheckout = document.getElementById("mCheckout");

[qbCheckin, mCheckin].forEach((el) => {
  el.min = todayStr;
  el.value = todayStr;
});
[qbCheckout, mCheckout].forEach((el) => {
  el.min = tomorrowStr;
  el.value = tomorrowStr;
});

// 3. Room Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const roomCards = document.querySelectorAll(".room-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    roomCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 4. Booking Modal Logic & Dynamic Price Calculation
const bookingModal = document.getElementById("bookingModal");
const mRoom = document.getElementById("mRoom");

function openBookingModal(roomType = null) {
  if (roomType) {
    mRoom.value = roomType;
  }
  calculateTotal();
  bookingModal.classList.add("open");
}

function closeBookingModal() {
  bookingModal.classList.remove("open");
}

bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

function calculateTotal() {
  const selectedOption = mRoom.options[mRoom.selectedIndex];
  const rate = parseInt(selectedOption.getAttribute("data-price"), 10);

  const d1 = new Date(mCheckin.value);
  const d2 = new Date(mCheckout.value);
  let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));

  if (isNaN(nights) || nights < 1) {
    nights = 1;
    const nextDay = new Date(d1);
    nextDay.setDate(d1.getDate() + 1);
    if (!isNaN(nextDay.getTime())) {
      mCheckout.value = formatDate(nextDay);
    }
  }

  const total = nights * rate;
  document.getElementById("summaryNights").textContent = `${nights} คืน`;
  document.getElementById("summaryRate").textContent = `฿${rate.toLocaleString()}`;
  document.getElementById("summaryTotal").textContent = `฿${total.toLocaleString()}`;
}

// 5. Quick Booking Bar Submit
document.getElementById("quickBookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  mCheckin.value = qbCheckin.value;
  mCheckout.value = qbCheckout.value;
  document.getElementById("mGuests").value = document.getElementById("qbGuests").value;
  openBookingModal(document.getElementById("qbRoom").value);
});

// 6. Modal Booking Confirmation
document.getElementById("modalBookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const guestName = document.getElementById("mName").value;
  const roomName = mRoom.options[mRoom.selectedIndex].text.split("—")[0].trim();
  const total = document.getElementById("summaryTotal").textContent;

  closeBookingModal();
  showToast(
    `✅ สำรองห้องพักสำเร็จ! คุณ ${guestName} (${roomName}) ยอดรวม ${total} เจ้าหน้าที่จะติดต่อยืนยันกลับโดยเร็วที่สุด`
  );
  e.target.reset();
  mCheckin.value = todayStr;
  mCheckout.value = tomorrowStr;
});

// 7. Contact Form & Newsletter Submit
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value;
  showToast(`📩 ขอบคุณคุณ ${name} ระบบได้รับข้อความของคุณเรียบร้อยแล้ว`);
  e.target.reset();
});

function handleNewsletter(e) {
  e.preventDefault();
  showToast("🎉 สมัครรับข่าวสารและโปรโมชั่นจาก Kiattisat Hotel สำเร็จ!");
  e.target.reset();
}

// 8. Toast Helper
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 5000);
}