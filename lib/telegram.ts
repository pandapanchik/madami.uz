// Adminga Telegram orqali xabar yuborish
export async function notifyAdmin(text: string): Promise<void> {
  const token = process.env.BOT_TOKEN;
  const chatId = process.env.ADMIN_ID;

  if (!token || !chatId) {
    console.warn("BOT_TOKEN yoki ADMIN_ID topilmadi — Telegram xabari yuborilmadi.");
    return;
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!res.ok) {
    console.error("Telegram xabarida xato:", await res.text());
  }
}
