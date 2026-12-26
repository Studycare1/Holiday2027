// ================= अवकाश डेटा 2027 =================
const holidays = [
  { name: "गुरु गोविन्द सिंह जन्म दिवस", date: "2027-01-15", day: "शुक्रवार" },
  { name: "शब-ए-बारात", date: "2027-01-24", day: "रविवार" },
  { name: "गणतंत्र दिवस", date: "2027-01-26", day: "मंगलवार" },
  { name: "बसंत पंचमी", date: "2027-02-11", day: "गुरुवार" },
  { name: "संत रविदास जयंती", date: "2027-02-20", day: "शनिवार" },
  { name: "महाशिवरात्रि", date: "2027-03-06", day: "शनिवार" },
  { name: "ईद-उल-फितर (ईद)", date: "2027-03-10", day: "बुधवार" },
  { name: "बिहार दिवस", date: "2027-03-22", day: "सोमवार" },
  { name: "होली", date: "2027-03-23", day: "मंगलवार" },
  { name: "होली (दूसरा दिन)", date: "2027-03-24", day: "बुधवार" },
  { name: "गुड फ्राइडे", date: "2027-03-26", day: "शुक्रवार" },
  { name: "सम्राट अशोक जयन्ती / अम्बेडकर जयन्ती", date: "2027-04-14", day: "बुधवार" },
  { name: "रामनवमी", date: "2027-04-15", day: "गुरुवार" },
  { name: "महावीर जयन्ती", date: "2027-04-19", day: "सोमवार" },
  { name: "वीर कुंवर सिंह जयन्ती", date: "2027-04-23", day: "शुक्रवार" },
  { name: "मई दिवस", date: "2027-05-01", day: "शनिवार" },
  { name: "जानकी नवमी", date: "2027-05-14", day: "शुक्रवार" },
  { name: "ईदुल जोहा (बकरीद)", date: "2027-05-17", day: "सोमवार" },
  { name: "बुद्ध पूर्णिमा", date: "2027-05-20", day: "गुरुवार" },
  { name: "ग्रीष्मकालीन अवकाश (प्रारंभ)", date: "2027-06-02", day: "बुधवार" },
  { name: "कबीर जयंती / मुहर्रम", date: "2027-06-15", day: "मंगलवार" },
  { name: "ग्रीष्मकालीन अवकाश (अंतिम दिन)", date: "2027-06-21", day: "सोमवार" },
  { name: "चेहल्लुम", date: "2027-07-25", day: "रविवार" },
  { name: "स्वतंत्रता दिवस / हजरत मोहम्मद साहब जन्म दिवस", date: "2027-08-15", day: "रविवार" },
  { name: "अतिरिक्त श्रावणी सोमवार", date: "2027-08-16", day: "सोमवार" },
  { name: "रक्षाबंधन", date: "2027-08-17", day: "मंगलवार" },
  { name: "श्री कृष्ण जन्माष्टमी", date: "2027-08-25", day: "बुधवार" },
  { name: "हरि तालिका प्रत (तीज प्रत)", date: "2027-09-03", day: "शुक्रवार" },
  { name: "अनन्त चतुर्दशी", date: "2027-09-14", day: "मंगलवार" },
  { name: "जीवित पुत्रिका प्रत (जीउतिया)", date: "2027-09-23", day: "गुरुवार" },
  { name: "दुर्गा पूजा (कलश स्थापन)", date: "2027-10-01", day: "शुक्रवार" },
  { name: "महात्मा गांधी जयन्ती", date: "2027-10-02", day: "शनिवार" },
  { name: "दुर्गा पूजा (प्रारंभ)", date: "2027-10-06", day: "बुधवार" },
  { name: "दुर्गा पूजा (अंतिम)", date: "2027-10-09", day: "शनिवार" },
  { name: "दीपावली / छिगपुज पूजा", date: "2027-10-29", day: "शुक्रवार" },
  { name: "भैया दूज", date: "2027-10-31", day: "रविवार" },
  { name: "छठ पूजा", date: "2027-11-04", day: "गुरुवार" },
  { name: "छठ पूजा (अंतिम)", date: "2027-11-05", day: "शुक्रवार" },
  { name: "गुरु नानक जयन्ती / कार्तिक पूर्णिमा", date: "2027-11-14", day: "रविवार" },
  { name: "शीतकालीन अवकाश (प्रारंभ)", date: "2027-12-25", day: "शनिवार" },
  { name: "शीतकालीन अवकाश (अंतिम)", date: "2027-12-31", day: "शुक्रवार" }
];

// ================= Helpers =================
function formatDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
const todayStr = formatDate(new Date());
const tomorrowDate = new Date(); tomorrowDate.setDate(tomorrowDate.getDate() + 1);
const tomorrowStr = formatDate(tomorrowDate);

// ================= Table Render =================
const tbody = document.getElementById("holidayTable");
let currentFilter = "all";
let currentSearch = "";

function renderTable() {
  tbody.innerHTML = "";
  holidays.forEach((h, i) => {
    const isToday = h.date === todayStr;
    const isUpcoming = h.date > todayStr;
    const isDone = h.date < todayStr;

    if (currentFilter === "upcoming" && !isUpcoming && !isToday) return;
    if (currentFilter === "done" && !isDone) return;
    if (currentSearch && !h.name.toLowerCase().includes(currentSearch.toLowerCase()) && !h.date.includes(currentSearch)) return;

    const tr = document.createElement("tr");
    if (isToday) tr.classList.add("today");
    else if (isUpcoming) tr.classList.add("upcoming");
    else tr.classList.add("done");

    let badge = "";
    if (isToday) badge = `<span class="badge today">आज</span>`;
    else if (isUpcoming) badge = `<span class="badge upcoming">आने वाला</span>`;
    else badge = `<span class="badge done">बीत गया</span>`;

    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${h.name}</td>
      <td>${h.date}</td>
      <td>${h.day}</td>
      <td>${badge}</td>
    `;
    tbody.appendChild(tr);
  });
}
renderTable();

// ================= Search & Filter =================
document.getElementById("searchInput").addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderTable();
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentFilter = chip.dataset.filter;
    renderTable();
  });
});

// ================= Countdown =================
function updateCountdown() {
  const now = new Date();
  const upcoming = holidays.find(h => new Date(h.date + "T00:00:00") >= now);
  const cdText = document.getElementById("cdText");
  if (!upcoming) {
    cdText.textContent = "इस वर्ष कोई अवकाश शेष नहीं।";
    return;
  }
  const target = new Date(upcoming.date + "T00:00:00");
  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  cdText.textContent = `अगला अवकाश: ${upcoming.name} — ${days} दिन ${hours} घं ${mins} मि में`;
}
updateCountdown();
setInterval(updateCountdown, 60000);

// ================= Service Worker =================
let swReg;
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      swReg = await navigator.serviceWorker.register("sw.js");
      console.log("SW registered:", swReg);
    } catch (err) {
      console.error("SW failed:", err);
    }
  });
}

// ================= Notification =================
const notifyBtn = document.getElementById("notifyBtn");
const testBtn = document.getElementById("testBtn");
const statusEl = document.getElementById("status");

notifyBtn.addEventListener("click", async () => {
  if (!("Notification" in window)) {
    statusEl.textContent = "❌ यह ब्राउज़र नोटिफिकेशन सपोर्ट नहीं करता।";
    return;
  }
  const perm = await Notification.requestPermission();
  if (perm === "granted") {
    statusEl.textContent = "✅ नोटिफिकेशन चालू है। ऐप बंद न करें।";
    new Notification("बिहार अवकाश 2027", {
      body: "नोटिफिकेशन सफलतापूर्वक चालू हो गया।",
      icon: "icons/icon-192.png"
    });
    startScheduler();
  } else {
    statusEl.textContent = "⚠️ अनुमति नहीं दी गई।";
  }
});

testBtn.addEventListener("click", () => {
  if (Notification.permission === "granted") {
    new Notification("🧪 टेस्ट नोटिफिकेशन", {
      body: "यह एक टेस्ट नोटिफिकेशन है।",
      icon: "icons/icon-192.png"
    });
  } else {
    statusEl.textContent = "पहले नोटिफिकेशन चालू करें।";
  }
});

// ================= Scheduler =================
let schedulerStarted = false;
function startScheduler() {
  if (schedulerStarted) return;
  schedulerStarted = true;
  checkAndNotify();
  setInterval(checkAndNotify, 60 * 1000);
}

function checkAndNotify() {
  const now = new Date();
  const tStr = formatDate(now);
  const tom = new Date(now); tom.setDate(now.getDate() + 1);
  const tomStr = formatDate(tom);
  const hr = now.getHours();
  const min = now.getMinutes();

  if ((hr === 15 || hr === 21) && min === 0) {
    holidays.forEach(h => {
      if (h.date === tomStr) {
        sendNotification("कल अवकाश है! 📅",
          `कल (${h.date}, ${h.day}) को "${h.name}" है।`);
      }
    });
  }
  if (hr === 8 && min === 0) {
    holidays.forEach(h => {
      if (h.date === tStr) {
        sendNotification("आज अवकाश है! 🎉",
          `आज "${h.name}" के कारण अवकाश है।`);
      }
    });
  }
}

function sendNotification(title, body) {
  if (Notification.permission === "granted") {
    if (swReg && swReg.active) {
      swReg.active.showNotification(title, {
        body,
        icon: "icons/icon-192.png",
        badge: "icons/icon-192.png",
        tag: title + body,
        requireInteraction: true
      });
    } else {
      new Notification(title, { body, icon: "icons/icon-192.png" });
    }
  }
}

// ================= Install Prompt =================
const installBtn = document.getElementById("installBtn");
let deferredPrompt;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.style.display = "inline-block";
});
installBtn.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") installBtn.style.display = "none";
    deferredPrompt = null;
  }
});
