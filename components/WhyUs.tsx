const items = [
  {
    title: "Tajribali mutaxassislar",
    text: "Har bir talaba bilan shaxsan ishlaymiz va jarayonni birga olib boramiz.",
    icon: (
      <path d="M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.9 7.2 17l.9-5.4L4.2 7.7l5.4-.8L12 2z" />
    ),
  },
  {
    title: "Yuqori viza ko'rsatkichi",
    text: "Hujjatlarni to'g'ri tayyorlab, viza suhbatiga puxta tayyorlaymiz.",
    icon: <path d="M20 6L9 17l-5-5" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: "Boshidan oxirigacha",
    text: "Universitet tanlashdan yotoqxonagacha — barcha bosqich bitta joyda.",
    icon: <path d="M4 12h16M12 4v16" strokeWidth="2" fill="none" strokeLinecap="round" />,
  },
  {
    title: "Shaffof jarayon",
    text: "Narx va muddatlar oldindan aniq — kutilmagan to'lovlarsiz.",
    icon: <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 5v5l3 3" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />,
  },
];

export default function WhyUs() {
  return (
    <section className="border-t border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Nega biz</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ishonch — bizning asosiy vazifamiz
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="rounded-2xl border border-line p-6 transition hover:border-brand/40">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand">
                <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" fill="currentColor">
                  {it.icon}
                </svg>
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
