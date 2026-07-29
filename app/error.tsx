"use client";

// Xatolik yuz berganda ko'rinadigan sahifa (qayta urinish tugmasi bilan)
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-content flex-col items-center justify-center px-5 text-center">
      <h2 className="font-display text-2xl font-semibold text-ink">
        Nimadir noto&apos;g&apos;ri ketdi
      </h2>
      <p className="mt-2 text-muted">Sahifani yuklashda muammo bo&apos;ldi. Iltimos, qayta urinib ko&apos;ring.</p>
      <button
        onClick={reset}
        className="mt-6 rounded-full bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-dark"
      >
        Qayta urinish
      </button>
    </div>
  );
}
