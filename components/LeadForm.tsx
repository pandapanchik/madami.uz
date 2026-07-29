"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(site.countries[0]);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit() {
    setError("");

    if (!name.trim()) {
      setError("Ismingizni kiriting.");
      return;
    }
    if (!/^[+\d][\d\s()-]{6,}$/.test(phone.trim())) {
      setError("To'g'ri telefon raqam kiriting.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, country, website }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(data.error || "Xatolik yuz berdi.");
        return;
      }
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Internet aloqasida muammo. Qayta urinib ko'ring.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-light text-brand">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">Rahmat!</h3>
        <p className="mt-2 text-muted">So&apos;rovingiz qabul qilindi. Mutaxassisimiz tez orada bog&apos;lanadi.</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-white p-8 shadow-[0_20px_50px_-24px_rgba(29,78,216,0.25)]">
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Ismingiz</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ism Familiya"
            className="w-full rounded-xl border border-line px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Telefon raqamingiz</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+998 90 123 45 67"
            inputMode="tel"
            className="w-full rounded-xl border border-line px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Qaysi davlat qiziqtiradi?</label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          >
            {site.countries.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Honeypot — odam ko'rmaydi, faqat botlar to'ldiradi */}
        <input
          type="text"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          onClick={submit}
          disabled={status === "loading"}
          className="w-full rounded-xl bg-brand px-6 py-3.5 font-medium text-white transition hover:bg-brand-dark disabled:opacity-60"
        >
          {status === "loading" ? "Yuborilmoqda..." : "Konsultatsiyaga yozilish"}
        </button>
        <p className="text-center text-xs text-muted">
          Ma&apos;lumotlaringiz faqat siz bilan bog&apos;lanish uchun ishlatiladi.
        </p>
      </div>
    </div>
  );
}
