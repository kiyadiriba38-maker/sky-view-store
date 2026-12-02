import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui";

export default async function NotFound() {
  const t = await getTranslations("general");

  return (
    <main className="sv-page sv-store flex min-h-[65vh] items-center justify-center px-4 py-16">
      <section className="w-full max-w-xl rounded-[2rem] border border-amber-200/15 bg-[#171513]/90 p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,.45)] backdrop-blur-xl sm:p-12">
        <span className="text-[10px] font-black uppercase tracking-[.3em] text-amber-200">Sky View Store</span>
        <p className="mt-8 bg-gradient-to-b from-amber-100 to-amber-500 bg-clip-text text-8xl font-black tracking-[-.08em] text-transparent sm:text-9xl">404</p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">{t("pageNotFound")}</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/50">This page may have moved, or the address may be incorrect.</p>
        <Button className="mt-7 rounded-full border border-amber-200/30 bg-amber-300 px-6 py-3 font-bold text-[#17120b] hover:bg-amber-200">
          <Link href="/">{t("goHome")}</Link>
        </Button>
      </section>
    </main>
  );
}
