import Link from "next/link";

// Yupqa, yopishib turadigan yuqori panel
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4">
        <Link href="/" className="font-display text-lg font-bold tracking-tight text-ink">
          MADAMI<span className="text-brand">.UZ</span>
        </Link>
        <a
          href="#konsultatsiya"
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Bepul konsultatsiya
        </a>
      </div>
    </header>
  );
}
