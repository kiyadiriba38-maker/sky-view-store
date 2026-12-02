"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui";

export default function Error({ reset }: { reset: () => void }) {
  const t = useTranslations("general");

  return (
    <main className="sv-page sv-store flex min-h-[65vh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-lg rounded-[2rem] border border-amber-200/15 bg-[#171513]/90 p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,.45)] backdrop-blur-xl sm:p-10">
        <span className="text-[10px] font-black uppercase tracking-[.3em] text-amber-200">Sky View Store · Recovery</span>
        <div className="mx-auto mt-6 flex size-16 items-center justify-center rounded-2xl border border-amber-200/20 bg-amber-300/10 text-3xl text-amber-200" aria-hidden="true">!</div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">{t("somethingWentWrongTitle")}</h1>
        <p className="mt-3 text-sm leading-6 text-white/55">{t("somethingWentWrongDescription")}</p>
        <Button onClick={reset} variant="nav" className="mt-7 w-full rounded-full border border-amber-200/30 bg-amber-300 px-5 py-3 font-bold text-[#17120b] transition hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200">
          {t("tryAgain")}
        </Button>
        <p className="mt-5 text-[10px] text-white/30">If the issue continues, return to the homepage and try again.</p>
      </section>
    </main>
  );
}
