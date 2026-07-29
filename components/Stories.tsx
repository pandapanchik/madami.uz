"use client";

import { useState } from "react";

type Story = {
  id: number;
  name: string;
  university: string;
  quote: string;
  imageUrl: string;
};

// Rasm topilmasa — ism bosh harflari bilan avatar ko'rsatamiz
function Avatar({ name, src }: { name: string; src: string }) {
  const [failed, setFailed] = useState(!src);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (failed || !src) {
    return (
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-light font-semibold text-brand-dark">
        {initials}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className="h-12 w-12 rounded-full object-cover"
    />
  );
}

export default function Stories({ stories }: { stories: Story[] }) {
  if (!stories.length) return null;
  return (
    <section id="hikoyalar" className="border-t border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-16 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand">Muvaffaqiyat hikoyalari</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Ular allaqachon o&apos;qishni boshladi
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.id} className="flex flex-col rounded-2xl border border-line p-6">
              <blockquote className="flex-1 leading-relaxed text-ink">
                &laquo;{s.quote}&raquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                <Avatar name={s.name} src={s.imageUrl} />
                <div>
                  <p className="font-medium text-ink">{s.name}</p>
                  <p className="text-sm text-muted">{s.university}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
