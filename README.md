# MADAMI.UZ — Konsalting sayti

Amerikada o'qish bo'yicha konsalting agentligi uchun bir sahifali (landing) sayt.
Tashrifchini bepul konsultatsiyaga yozilishga undaydi. So'rov bazaga saqlanadi va
darhol Telegram orqali adminga yuboriladi.

**Texnologiyalar:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · PostgreSQL · Prisma

---

## 1. Nima kerak (oldindan)

Kompyuteringizda quyidagilar o'rnatilgan bo'lishi kerak:

- **Node.js** (18 yoki undan yuqori) — https://nodejs.org
- **PostgreSQL** — https://www.postgresql.org/download/
- **Telegram bot** — Telegramda `@BotFather` ga `/newbot` yozib bot yarating, `BOT_TOKEN` oling.
  O'zingizning Telegram ID'ingizni `@userinfobot` dan oling (bu `ADMIN_ID` bo'ladi).

---

## 2. O'rnatish (bir martalik)

Terminalni loyiha papkasida oching va ketma-ket yozing:

```bash
# 1. Kutubxonalarni o'rnatish
npm install

# 2. Sozlamalar faylini yaratish
cp .env.example .env
```

So'ng `.env` faylini oching va uchta qatorni o'zingiznikiga to'ldiring:

```
DATABASE_URL="postgresql://postgres:PAROL@localhost:5432/madami?schema=public"
BOT_TOKEN="BotFather bergan token"
ADMIN_ID="Sizning Telegram ID raqamingiz"
```

> `PAROL` — PostgreSQL o'rnatishda qo'ygan parolingiz.
> `madami` — baza nomi (PostgreSQL'da `CREATE DATABASE madami;` bilan yarating).

---

## 3. Bazani tayyorlash

```bash
# Jadvallarni yaratish (Lead, Story, Stat)
npm run db:migrate

# Boshlang'ich ma'lumot: statistika + 3 ta muvaffaqiyat hikoyasi
npm run db:seed
```

---

## 4. Ishga tushirish

```bash
npm run dev
```

So'ng brauzerda oching: **http://localhost:3000**

Formani to'ldirib "Konsultatsiyaga yozilish" bosing — so'rov bazaga tushadi va
Telegramingizga xabar keladi.

---

## 5. Ma'lumotni tahrirlash

- **Telefon, manzil, ijtimoiy tarmoq havolalari, davlatlar ro'yxati** → `lib/site.ts`
- **Statistika raqamlari va hikoyalar** → `prisma/seed.ts` ni tahrirlab, `npm run db:seed` ni qayta ishga tushiring.
- **Talabalar rasmlari** → `public/stories/` papkasiga `student1.jpg`, `student2.jpg`, `student3.jpg` qo'ying.
- **Kelgan so'rovlarni ko'rish** → `npm run db:studio` (brauzerda bazani ochadi).

---

## Foydali komandalar

| Komanda | Vazifasi |
|---|---|
| `npm run dev` | Loyihani ishga tushirish |
| `npm run db:migrate` | Jadvallarni yaratish/yangilash |
| `npm run db:seed` | Boshlang'ich ma'lumot yozish |
| `npm run db:studio` | Bazani brauzerda ko'rish |
| `npm run build` | Ishlab chiqarish (production) versiyasini yig'ish |
