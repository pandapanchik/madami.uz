const destinations = [
  {
    country: "Amerika Qo'shma Shtatlari",
    text: "Dunyoning yetakchi universitetlari, keng stipendiya imkoniyatlari va o'qishdan keyingi amaliyot (OPT) dasturi. Bakalavr va magistratura yo'nalishlari bo'yicha to'liq yordam beramiz.",
    tags: ["Bakalavr", "Magistratura", "Stipendiya", "OPT"],
  },
];

export default function Destinations() {
  return (
    <section id="yonalishlar" className="border-t border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Yo&apos;nalishlar</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Biz ishlaydigan davlatlar
        </h2>
        <div className="mt-12 grid gap-6">
          {destinations.map((d) => (
            <div
              key={d.country}
              className="rounded-3xl border border-line p-8 sm:flex sm:items-start sm:justify-between sm:gap-8"
            >
              <div className="max-w-2xl">
                <h3 className="font-display text-2xl font-bold text-ink">{d.country}</h3>
                <p className="mt-3 leading-relaxed text-muted">{d.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {d.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-brand-light px-3 py-1 text-xs font-medium text-brand-dark"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <a
                href="#konsultatsiya"
                className="mt-6 inline-block shrink-0 rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition hover:border-brand hover:text-brand sm:mt-0"
              >
                Batafsil so&apos;rash
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
