const services = [
  { title: "Universitetga hujjat", text: "Mos universitetni tanlab, ariza va hujjatlarni to'liq tayyorlaymiz." },
  { title: "Viza", text: "DS-160, suhbatga tayyorgarlik va kerakli hujjatlar bilan yordam beramiz." },
  { title: "Til / IELTS", text: "Til imtihoniga tayyorgarlik va ballni oshirish bo'yicha yo'naltiramiz." },
  { title: "Grant va stipendiya", text: "Moliyaviy yordam va stipendiya imkoniyatlarini birga topamiz." },
  { title: "Yotoqxona va turmush", text: "Yashash joyi va dastlabki joylashuvni tashkil qilib beramiz." },
];

export default function Services() {
  return (
    <section id="xizmatlar" className="border-t border-line bg-brand-light/30">
      <div className="mx-auto max-w-content px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Xizmatlar</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Yo&apos;lning har bosqichida yordam
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
