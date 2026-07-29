import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { notifyAdmin } from "@/lib/telegram";

// Oddiy in-memory rate-limit (bitta IP daqiqasiga 5 marta)
const WINDOW_MS = 60_000;
const MAX_HITS = 5;
const hits = new Map<string, { count: number; ts: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.ts > WINDOW_MS) {
    hits.set(ip, { count: 1, ts: now });
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_HITS;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Juda ko'p urinish. Iltimos, birozdan so'ng qayta urining." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "So'rov noto'g'ri." }, { status: 400 });
  }

  // Honeypot — bot to'ldiradigan yashirin maydon. To'ldirilgan bo'lsa, jimgina rad etamiz.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const country = String(body.country ?? "").trim() || "—";

  // Validatsiya
  if (!name) {
    return NextResponse.json({ ok: false, error: "Ismingizni kiriting." }, { status: 400 });
  }
  if (!/^[+\d][\d\s()-]{6,}$/.test(phone)) {
    return NextResponse.json(
      { ok: false, error: "To'g'ri telefon raqam kiriting." },
      { status: 400 }
    );
  }

  try {
    await prisma.lead.create({ data: { name, phone, country } });
  } catch (e) {
    console.error("Lead saqlashda xato:", e);
    return NextResponse.json(
      { ok: false, error: "Serverda xatolik. Keyinroq urinib ko'ring." },
      { status: 500 }
    );
  }

  // Adminga xabar (agar ishlamasa ham, so'rov saqlangani muhim)
  const text =
    `🆕 <b>Yangi so'rov — MADAMI.UZ</b>\n\n` +
    `👤 Ism: ${name}\n` +
    `📞 Telefon: ${phone}\n` +
    `🌍 Davlat: ${country}`;
  await notifyAdmin(text).catch(() => {});

  return NextResponse.json({ ok: true });
}
