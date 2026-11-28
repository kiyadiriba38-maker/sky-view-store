export default function StorefrontLoading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading Sky View Store"
      className="relative min-h-[70vh] overflow-hidden bg-[#121212] px-4 py-10 text-white sm:px-6 lg:px-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.14),transparent_68%)]" />
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mb-10 flex items-center justify-between gap-4">
          <div className="h-3 w-32 motion-safe:animate-pulse rounded-full bg-white/10" />
          <div className="hidden gap-3 sm:flex">
            <div className="h-8 w-20 motion-safe:animate-pulse rounded-full bg-white/[0.07]" />
            <div className="h-8 w-20 motion-safe:animate-pulse rounded-full bg-white/[0.07]" />
            <div className="h-8 w-20 motion-safe:animate-pulse rounded-full bg-white/[0.07]" />
          </div>
        </div>
        <section className="grid min-h-[340px] items-center gap-10 rounded-[2rem] border border-white/[0.08] bg-white/[0.025] p-6 shadow-2xl shadow-black/20 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-14">
          <div className="space-y-5">
            <div className="h-3 w-36 motion-safe:animate-pulse rounded-full bg-amber-400/20" />
            <div className="space-y-3">
              <div className="h-9 w-full max-w-lg motion-safe:animate-pulse rounded-xl bg-white/10 sm:h-12" />
              <div className="h-9 w-4/5 max-w-md motion-safe:animate-pulse rounded-xl bg-white/10 sm:h-12" />
            </div>
            <div className="h-3 w-full max-w-md motion-safe:animate-pulse rounded-full bg-white/[0.07]" />
            <div className="h-3 w-3/4 max-w-sm motion-safe:animate-pulse rounded-full bg-white/[0.07]" />
            <div className="h-11 w-40 motion-safe:animate-pulse rounded-full bg-amber-400/20" />
          </div>
          <div className="relative mx-auto aspect-[5/4] w-full max-w-lg overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_45%,rgba(245,158,11,0.13),transparent_60%),#191919]">
            <div className="absolute left-[15%] top-[18%] h-28 w-28 motion-safe:animate-pulse rounded-2xl bg-white/[0.06] sm:h-36 sm:w-36" />
            <div className="absolute bottom-[14%] right-[12%] h-32 w-32 motion-safe:animate-pulse rounded-2xl bg-white/[0.08] sm:h-44 sm:w-44" />
            <div className="absolute right-[18%] top-[12%] h-16 w-16 motion-safe:animate-pulse rounded-full bg-amber-400/10" />
          </div>
        </section>
        <div className="mt-12 flex items-center justify-between gap-4">
          <div className="h-5 w-44 motion-safe:animate-pulse rounded-lg bg-white/10" />
          <div className="h-3 w-24 motion-safe:animate-pulse rounded-full bg-white/[0.06]" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
              <div className="aspect-square motion-safe:animate-pulse rounded-xl bg-white/[0.07]" />
              <div className="mt-4 h-3 w-4/5 motion-safe:animate-pulse rounded-full bg-white/10" />
              <div className="mt-2 h-3 w-2/5 motion-safe:animate-pulse rounded-full bg-amber-400/15" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading marketplace content…</span>
    </main>
  );
}
