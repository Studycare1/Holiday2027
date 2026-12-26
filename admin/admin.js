import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, collection, addDoc, deleteDoc, doc, getDocs }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const loginView = document.getElementById("loginView");
const dashView = document.getElementById("dashView");
const loginMsg = document.getElementById("loginMsg");

document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value;
  try {
    await signInWithEmailAndPassword(auth, email, pass);
  } catch (e) {
    loginMsg.textContent = "❌ लॉगिन विफल: " + e.message;
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => signOut(auth));

onAuthStateChanged(auth, (user) => {
  if (user) {
    loginView.classList.add("hidden");
    dashView.classList.remove("hidden");
    loadHolidays();
  } else {
    loginView.classList.remove("hidden");
    dashView.classList.add("hidden");
  }
});

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
  });
});

async function loadHolidays() {
  const list = document.getElementById("holidayList");
  list.innerHTML = "";
  const snap = await getDocs(collection(db, "holidays"));
  snap.forEach(d => {
    const data = d.data();
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${data.name}</td><td>${data.date}</td><td><button data-id="${d.id}">हटाएँ</button></td>`;
    tr.querySelector("button").addEventListener("click", async () => {
      await deleteDoc(doc(db, "holidays", d.id));
      loadHolidays();
    });
    list.appendChild(tr);
  });
}

document.getElementById("addHolidayBtn").addEventListener("click", async () => {
  const name = document.getElementById("hName").value.trim();
  const date = document.getElementById("hDate").value;
  if (!name || !date) return alert("नाम और तिथि दोनों भरें");
  await addDoc(collection(db, "holidays"), { name, date });
  document.getElementById("hName").value = "";
  document.getElementById("hDate").value = "";
  loadHolidays();
});

document.getElementById("loadTokensBtn").addEventListener("click", async () => {
  const list = document.getElementById("tokenList");
  list.innerHTML = "";
  const snap = await getDocs(collection(db, "tokens"));
  let count = 0;
  snap.forEach(d => {
    const li = document.createElement("li");
    li.textContent = d.data().token.slice(0, 100) + "...";
    list.appendChild(li);
    count++;
  });
  document.getElementById("tokenCount").textContent = count;
});

// नोटिफिकेशन भेजने के लिए (अभी Cloud Function की ज़रूरत है)
document.getElementById("sendNotifBtn").addEventListener("click", async () => {
  const title = document.getElementById("notifTitle").value.trim();
  const body = document.getElementById("notifBody").value.trim();
  const msg = document.getElementById("notifMsg");
  if (!title || !body) return alert("शीर्षक और संदेश भरें");

  try {
    const res = await fetch("https://asia-south1-html-7283f.cloudfunctions.net/sendNotification", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body })
    });
    const data = await res.json();
    if (res.ok) {
      msg.textContent = `✅ भेजा गया: ${data.sent}/${data.total} डिवाइस`;
    } else {
      msg.textContent = "⚠️ त्रुटि: " + (data.error || res.status);
    }
  } catch (e) {
    msg.textContent = "❌ एरर: " + e.message;
  }
});
