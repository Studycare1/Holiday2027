const { onRequest } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");

admin.initializeApp();
setGlobalOptions({ region: "asia-south1" });

const db = admin.firestore();

/**
 * सभी tokens को notification भेजें
 * POST body: { title, body }
 */
exports.sendNotification = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const { title, body } = req.body || {};
  if (!title || !body) {
    return res.status(400).json({ error: "title और body दोनों ज़रूरी हैं" });
  }

  try {
    const snap = await db.collection("tokens").get();
    const tokens = snap.docs.map((d) => d.data().token).filter(Boolean);

    if (tokens.length === 0) {
      return res.status(400).json({ error: "कोई डिवाइस token नहीं मिला" });
    }

    // FCM का multicast API (sendEachForMulticast)
    const response = await admin.messaging().sendEachForMulticast({
      notification: { title, body },
      webpush: {
        notification: {
          icon: "/icons/icon-192.png",
          badge: "/icons/icon-192.png",
          requireInteraction: true
        }
      },
      tokens: tokens
    });

    // अमान्य tokens हटाएँ
    const badTokens = [];
    response.responses.forEach((r, i) => {
      if (!r.success) {
        const code = r.error && r.error.code;
        if (
          code === "messaging/invalid-registration-token" ||
          code === "messaging/registration-token-not-registered"
        ) {
          badTokens.push(tokens[i]);
        }
      }
    });

    if (badTokens.length > 0) {
      const batch = db.batch();
      badTokens.forEach((t) => {
        const q = db.collection("tokens").where("token", "==", t);
        // नोट: Firestore query से delete करने के लिए अलग loop
      });
      // सरल: हर bad token के लिए query करके delete
      for (const t of badTokens) {
        const q = await db.collection("tokens").where("token", "==", t).get();
        q.forEach((doc) => batch.delete(doc.ref));
      }
      await batch.commit();
    }

    return res.json({
      success: true,
      total: tokens.length,
      sent: response.successCount,
      failed: response.failureCount,
      cleaned: badTokens.length
    });
  } catch (err) {
    console.error("sendNotification error:", err);
    return res.status(500).json({ error: err.message });
  }
});

/**
 * शेड्यूल्ड नोटिफिकेशन: रोज़ शाम 3 बजे, रात 9 बजे, सुबह 8 बजे (IST)
 * Cloud Scheduler से चलेगा
 */
exports.scheduledNotification = onSchedule(
  {
    schedule: "0 15,21,8 * * *",
    timeZone: "Asia/Kolkata"
  },
  async () => {
    const now = new Date();
    const istNow = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));
    const today = istNow.toISOString().split("T")[0];
    const tomorrow = new Date(istNow.getTime() + 86400000)
      .toISOString()
      .split("T")[0];
    const hour = istNow.getUTCHours();

    let notification = null;

    // 1 दिन पहले: शाम 3 या रात 9 बजे
    if (hour === 15 || hour === 21) {
      const snap = await db.collection("holidays").where("date", "==", tomorrow).get();
      if (!snap.empty) {
        const h = snap.docs[0].data();
        notification = {
          title: "कल अवकाश है! 📅",
          body: `कल (${h.date}) को "${h.name}" है।`
        };
      }
    }

    // उस दिन सुबह 8 बजे
    if (hour === 8) {
      const snap = await db.collection("holidays").where("date", "==", today).get();
      if (!snap.empty) {
        const h = snap.docs[0].data();
        notification = {
          title: "आज अवकाश है! 🎉",
          body: `आज "${h.name}" के कारण अवकाश है।`
        };
      }
    }

    if (!notification) {
      console.log("आज भेजने के लिए कोई नोटिफिकेशन नहीं:", { hour, today, tomorrow });
      return;
    }

    const tokensSnap = await db.collection("tokens").get();
    const tokens = tokensSnap.docs.map((d) => d.data().token).filter(Boolean);
    if (tokens.length === 0) {
      console.log("कोई token नहीं");
      return;
    }

    const response = await admin.messaging().sendEachForMulticast({
      notification,
      webpush: {
        notification: {
          icon: "/icons/icon-192.png",
          badge: "/icons/icon-192.png",
          requireInteraction: true
        }
      },
      tokens
    });

    console.log("Scheduled notification भेजा:", {
      sent: response.successCount,
      failed: response.failureCount
    });
  }
);
