const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function sendTelegram(message) {
  const url = `https://api.telegram.org/bot${TOKEN}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message,
      parse_mode: "HTML"
    })
  });
  const data = await res.json();
  console.log("Telegram:", data.ok ? "✅ भेजा गया" : "❌ " + data.description);
}

async function main() {
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const today = ist.toISOString().split("T")[0];
  const tomorrow = new Date(ist.getTime() + 86400000).toISOString().split("T")[0];

  const message = `🧪 <b>टेस्ट नोटिफिकेशन</b>\n\n` +
    `अगर कल अवकाश होता, तो यह मैसेज आता:\n\n` +
    `📅 <b>कल अवकाश है!</b>\n` +
    `📌 (टेस्ट) होली\n` +
    `🗓️ तिथि: ${tomorrow}\n\n` +
    `— बिहार अवकाश 2027\n\n` +
    `⏰ टेस्ट समय: ${ist.toISOString().replace("T", " ").slice(0, 16)} IST`;

  await sendTelegram(message);
}

main().catch(console.error);
