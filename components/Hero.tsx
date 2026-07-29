import { site } from "@/lib/site";

// Signatura elementi: "Toshkent → Amerika" yo'nalish chizig'i
function RouteMark() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-line bg-brand-light/60 px-4 py-1.5 text-sm font-medium text-brand-dark">
      <span>Toshkent</span>
      <span className="flex items-center gap-1 text-brand">
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        <span className="h-px w-8 bg-brand/50" />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M2 16l20-8-9 9-2-4-4-1z"
            fill="currentColor"
          />
        </svg>
        <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      </span>
      <span>Amerika</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-16 sm:py-24 lg:grid-cols-2">
        <div className="fade-up">
          <RouteMark />
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Amerikada o&apos;qish orzuyingizni haqiqatga aylantiramiz
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            {site.name} — universitetga hujjat topshirishdan viza va uchishgacha,
            har bosqichda yoningizda. Yo&apos;lni bepul konsultatsiyadan boshlang.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#konsultatsiya"
              className="rounded-full bg-brand px-7 py-3.5 font-medium text-white transition hover:bg-brand-dark"
            >
              Bepul konsultatsiya
            </a>
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-7 py-3.5 font-medium text-ink transition hover:border-brand hover:text-brand"
            >
              Telegram orqali yozish
            </a>
          </div>
        </div>

        {/* O'ng tarafdagi toza vizual karta */}
        <div className="fade-up lg:justify-self-end">
          <div className="relative w-full max-w-md rounded-3xl border border-line bg-white p-8 shadow-[0_1px_0_rgba(15,23,42,0.04),0_20px_50px_-20px_rgba(29,78,216,0.25)]">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted">Qabul jarayoni</span>
              <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
                Ochiq
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {[
                { step: "1", title: "Bepul konsultatsiya", note: "Vaziyatingizni baholaymiz" },
                { step: "2", title: "Universitet va hujjat", note: "Mosini tanlab, ariza qilamiz" },
                { step: "3", title: "Viza va uchish", note: "Suhbatga to'liq tayyorlaymiz" },
              ].map((s) => (
                <div key={s.step} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {s.step}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{s.title}</p>
                    <p className="text-sm text-muted">{s.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
