importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAUjyZlYaGc_cjNKKUP3h-gYHm_z3h5Jn4",
  authDomain: "html-7283f.firebaseapp.com",
  projectId: "html-7283f",
  storageBucket: "html-7283f.firebasestorage.app",
  messagingSenderId: "241899637895",
  appId: "1:241899637895:web:a78994b46a8d8da30f3c22"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(
    payload.notification?.title || "अवकाश 2027",
    {
      body: payload.notification?.body || "",
      icon: "../icons/icon-192.png",
      badge: "../icons/icon-192.png"
    }
  );
});
