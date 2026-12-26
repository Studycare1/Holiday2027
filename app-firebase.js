import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyAUjyZlYaGc_cjNKKUP3h-gYHm_z3h5Jn4",
  authDomain: "html-7283f.firebaseapp.com",
  projectId: "html-7283f",
  storageBucket: "html-7283f.firebasestorage.app",
  messagingSenderId: "241899637895",
  appId: "1:241899637895:web:a78994b46a8d8da30f3c22"
};

const VAPID_KEY = "BNgfolnKUtJXo5SYTmFWOGrZcYIgqdWNkDV93YKApk3HQL1nNn9UB-wWlVDzDCOFCt_Bv094xshs3narRtSqpSQ";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const messaging = getMessaging(app);

window.enableFirebaseFCM = async function () {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== "granted") return console.warn("Notification denied");
    const token = await getToken(messaging, { vapidKey: VAPID_KEY });
    if (token) {
      await addDoc(collection(db, "tokens"), {
        token,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem("fcmToken", token);
      console.log("FCM token saved:", token);
    }
  } catch (e) {
    console.warn("FCM error:", e);
  }
};

onMessage(messaging, (payload) => {
  new Notification(payload.notification.title, {
    body: payload.notification.body,
    icon: "icons/icon-192.png"
  });
});
