const shimmer = "motion-safe:animate-pulse rounded-xl bg-white/[0.07]";
const panel = "rounded-3xl border border-white/[0.08] bg-[#171717] p-5 shadow-xl shadow-black/10";

export const ProductPageSkeleton = () => (
  <main aria-busy="true" aria-label="Loading product details" className="min-h-[70vh] bg-[#121212] px-4 py-8 text-white sm:px-6 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 h-3 w-48 rounded-full bg-white/[0.06]" />
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <section className={panel}>
          <div className="grid gap-3 sm:grid-cols-[76px_1fr]">
            <div className="order-2 flex gap-2 sm:order-1 sm:flex-col">
              {Array.from({ length: 4 }, (_, i) => <div key={i} className={`aspect-square w-16 ${shimmer}`} />)}
            </div>
            <div className={`order-1 aspect-square w-full rounded-2xl bg-[radial-gradient(ellipse_at_50%_40%,rgba(245,158,11,.12),transparent_65%),#202020] motion-safe:animate-pulse sm:order-2`} />
          </div>
        </section>
        <section className={`${panel} space-y-6`}>
          <div className="h-3 w-28 rounded-full bg-amber-400/15" />
          <div className="space-y-3">
            <div className={`h-8 w-11/12 ${shimmer}`} />
            <div className={`h-8 w-3/4 ${shimmer}`} />
          </div>
          <div className={`h-7 w-36 bg-amber-400/15 ${shimmer}`} />
          <div className="h-px bg-white/[0.08]" />
          <div className="space-y-3">
            <div className={`h-3 w-24 ${shimmer}`} />
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 4 }, (_, i) => <div key={i} className={`h-10 w-20 ${shimmer}`} />)}
            </div>
          </div>
          <div className="space-y-2">
            <div className={`h-3 w-32 ${shimmer}`} />
            <div className={`h-3 w-24 ${shimmer}`} />
          </div>
          <div className="h-12 w-full rounded-full bg-amber-400/20" />
          <div className="h-12 w-full rounded-full border border-white/[0.08] bg-white/[0.04]" />
          <div className="h-px bg-white/[0.08]" />
          <div className="space-y-2">
            <div className={`h-3 w-full ${shimmer}`} />
            <div className={`h-3 w-11/12 ${shimmer}`} />
            <div className={`h-3 w-4/5 ${shimmer}`} />
          </div>
        </section>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => <div key={i} className={`h-28 ${panel} ${shimmer}`} />)}
      </div>
    </div>
    <span className="sr-only">Loading product details…</span>
  </main>
);

export const CheckoutPageSkeleton = () => (
  <main aria-busy="true" aria-label="Loading checkout" className="min-h-[80vh] bg-[#121212] px-4 py-8 text-white sm:px-6 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <div className="mx-auto mb-8 h-8 w-56 rounded-xl bg-white/[0.08] motion-safe:animate-pulse" />
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className={panel}>
          <div className="mb-6 h-5 w-44 rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
          <div className="space-y-4">
            {Array.from({ length: 5 }, (_, i) => <div key={i} className={`h-12 w-full ${shimmer}`} />)}
          </div>
          <div className="mt-6 h-12 w-44 rounded-full bg-amber-400/15" />
        </section>
        <section className={panel}>
          <div className="mb-6 h-5 w-40 rounded-lg bg-white/[0.08] motion-safe:animate-pulse" />
          <div className="space-y-5">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`size-16 shrink-0 ${shimmer}`} />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className={`h-3 w-3/4 ${shimmer}`} />
                  <div className={`h-3 w-1/3 ${shimmer}`} />
                </div>
                <div className={`h-3 w-14 ${shimmer}`} />
              </div>
            ))}
          </div>
          <div className="mt-7 space-y-3 border-t border-white/[0.08] pt-5">
            {Array.from({ length: 3 }, (_, i) => <div key={i} className="flex justify-between gap-4"><div className={`h-3 w-24 ${shimmer}`} /><div className={`h-3 w-20 ${shimmer}`} /></div>)}
            <div className="flex justify-between border-t border-white/[0.08] pt-4"><div className="h-5 w-16 rounded-lg bg-white/10 motion-safe:animate-pulse" /><div className="h-5 w-28 rounded-lg bg-amber-400/15 motion-safe:animate-pulse" /></div>
          </div>
        </section>
      </div>
    </div>
    <span className="sr-only">Loading checkout…</span>
  </main>
);
