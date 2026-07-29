type Stat = { id: number; value: string; label: string };

export default function Stats({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <section className="border-t border-line bg-brand">
      <div className="mx-auto max-w-content px-5 py-14">
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.id}>
              <p className="font-display text-4xl font-bold text-white sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
