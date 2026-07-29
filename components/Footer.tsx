import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-ink">
              MADAMI<span className="text-brand">.UZ</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">{site.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Bog&apos;lanish</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>{site.phone}</li>
              <li>{site.address}</li>
              <li>{site.hours}</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Ijtimoiy tarmoqlar</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={site.telegram} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-brand">Telegram</a></li>
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-brand">Instagram</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-brand">WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Sahifalar</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="#xizmatlar" className="text-muted transition hover:text-brand">Xizmatlar</a></li>
              <li><a href="#yonalishlar" className="text-muted transition hover:text-brand">Yo&apos;nalishlar</a></li>
              <li><a href="#hikoyalar" className="text-muted transition hover:text-brand">Hikoyalar</a></li>
              <li><a href="#faq" className="text-muted transition hover:text-brand">Savol-javob</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. Barcha huquqlar himoyalangan.
        </div>
      </div>
    </footer>
  );
}
