// Yuklanish paytida ko'rinadigan skeleton
export default function Loading() {
  return (
    <div className="mx-auto max-w-content px-5 py-20">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-40 rounded bg-line" />
        <div className="h-12 w-3/4 rounded bg-line" />
        <div className="h-12 w-2/3 rounded bg-line" />
        <div className="h-5 w-1/2 rounded bg-line" />
        <div className="h-12 w-48 rounded-full bg-line" />
        <div className="grid gap-4 pt-10 sm:grid-cols-3">
          <div className="h-28 rounded-2xl bg-line" />
          <div className="h-28 rounded-2xl bg-line" />
          <div className="h-28 rounded-2xl bg-line" />
        </div>
      </div>
    </div>
  );
}
