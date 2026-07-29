"use client";

import { useState } from "react";

const faqs = [
  { q: "Xizmatlaringiz pullikmi?", a: "Birinchi konsultatsiya butunlay bepul. Keyingi xizmatlar narxini suhbatda aniq aytamiz." },
  { q: "Jarayon qancha vaqt oladi?", a: "Odatda universitetga qarab 2–6 oy. Muddatni birinchi uchrashuvda birga rejalashtiramiz." },
  { q: "Ingliz tilini bilmasam bo'ladimi?", a: "Ha. Til tayyorgarligi va IELTS bo'yicha ham yordam beramiz." },
  { q: "Viza olishga kafolat beramizmi?", a: "Vizani konsullik beradi. Biz esa hujjat va suhbat tayyorgarligi orqali imkoniyatingizni maksimal oshiramiz." },
  { q: "Qaysi hujjatlar kerak?", a: "Pasport, diplom yoki attestat va (bo'lsa) til sertifikati. Qolganini birga tayyorlaymiz." },
  { q: "Onlayn ishlay olasizmi?", a: "Ha, butun jarayonni masofadan — onlayn ham to'liq olib boramiz." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-t border-line bg-brand-light/30">
      <div className="mx-auto max-w-content px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Savol-javob</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ko&apos;p beriladigan savollar
        </h2>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-line rounded-2xl border border-line bg-white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-ink">{f.q}</span>
                  <span
                    className={`shrink-0 text-brand transition-transform ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                {isOpen && <p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
