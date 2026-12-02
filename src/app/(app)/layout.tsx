import { Suspense } from "react";
import Link from "next/link";

import type { Media } from "@/lib/core/types/payload-types";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AnalyticsLayout } from "@/components/layout/analytics";
import Footer from "@/components/layout/footer";
import Head from "@/components/layout/head";
import HeaderWrapper from "@/components/layout/header-wrapper";
import appConfig from "@/lib/core/config";
import DAL from "@/lib/core/dal";
import Providers from "@/lib/providers";
import { generateMetadataLayout } from "@/lib/seo/metadata";

import "@/lib/styles/globals.css";

// This layout reads CMS settings from Postgres; keep it request-time so
// production builds do not require a live database during static prerendering.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return generateMetadataLayout();
}

function StorefrontFallbackHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#121212]/85 px-4 text-white shadow-[0_10px_35px_rgba(0,0,0,.2)] backdrop-blur-2xl sm:px-6">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4">
        <Link href="/" className="shrink-0 text-sm font-black uppercase tracking-[.2em] text-white">
          SKY VIEW <span className="font-light text-amber-300">STORE</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[.13em] text-white/65 sm:gap-x-6">
          <Link href="/" className="transition hover:text-amber-300">Home</Link>
          <Link href="/shop" className="transition hover:text-amber-300">Shop</Link>
          <Link href="/categories" className="transition hover:text-amber-300">Categories</Link>
          <Link href="/deals" className="transition hover:text-amber-300">Deals</Link>
          <Link href="/demo-cart" className="transition hover:text-amber-300">Cart</Link>
          <Link href="/account" className="transition hover:text-amber-300">Account</Link>
        </nav>
      </div>
    </header>
  );
}

function StorefrontFallbackFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#101010] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-white/45 sm:flex-row sm:items-center">
        <p className="font-semibold tracking-[.14em] text-white/75">SKY VIEW STORE</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/about" className="hover:text-amber-300">About</Link>
          <Link href="/shipping" className="hover:text-amber-300">Shipping</Link>
          <Link href="/returns" className="hover:text-amber-300">Returns</Link>
          <Link href="/privacy" className="hover:text-amber-300">Privacy</Link>
          <Link href="/help" className="hover:text-amber-300">Help</Link>
        </nav>
        <p>Demo marketplace · No real payments</p>
      </div>
    </footer>
  );
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await DAL.querySiteSettings();
  const hasCmsBranding = Boolean(settings?.general?.logo);

  return (
    <html
      lang={appConfig.LOCAL.lang}
      dir={appConfig.LOCAL.dir}
      suppressHydrationWarning
    >
      <Head />
      <body>
        <AnalyticsLayout />
        <Providers>
          <div className="sv-page sv-store min-h-screen flex flex-col">
            <div className="layout-container sv-app-shell flex flex-col flex-1">
              {hasCmsBranding ? (
                <Suspense
                  fallback={
                    <div className="relative z-20 border-b max-h-17 md:px-18" />
                  }
                >
                  <HeaderWrapper
                    logo={settings.general.logo as Media}
                    header={settings.header}
                  />
                </Suspense>
              ) : (
                <StorefrontFallbackHeader />
              )}

              <main className="flex-1">{children}</main>
              {settings?.footer ? (
                <Footer footer={settings.footer} />
              ) : (
                <StorefrontFallbackFooter />
              )}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
