"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type DemoCartLine = { slug: string; title: string; priceETB: number; image: string; quantity: number };
const KEY = "sv-demo-cart";

function readCart(): DemoCartLine[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is DemoCartLine =>
      Boolean(item) && typeof item.slug === "string" && typeof item.title === "string" &&
      typeof item.image === "string" && (item.image.startsWith("/") || /^https:\/\//i.test(item.image)) &&
      typeof item.priceETB === "number" && Number.isFinite(item.priceETB) && item.priceETB >= 0 &&
      Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99
    );
  } catch { return []; }
}

export default function DemoCheckoutClient() {
  const [items, setItems] = useState<DemoCartLine[]>([]);
  const [complete, setComplete] = useState(false);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.priceETB * item.quantity, 0), [items]);

  useEffect(() => { setItems(readCart()); }, []);

  function placeSampleOrder() {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event("sv-demo-cart-change"));
    setItems([]);
    setComplete(true);
  }

  if (complete) return (
    <section className="mx-auto max-w-2xl rounded-3xl border border-amber-300/20 bg-[#191919] p-8 text-center sm:p-12">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-amber-300/15 text-2xl text-amber-200">✓</span>
      <p className="mt-6 text-[9px] font-bold uppercase tracking-[.22em] text-amber-300">Demo confirmation</p>
      <h1 className="mt-3 text-3xl font-semibold">Sample order completed.</h1>
      <p className="mt-4 text-sm leading-6 text-white/50">This was a local demonstration only. No order was sent to a seller, no payment was made, and nothing will be delivered.</p>
      <Link href="/shop" className="mt-8 inline-flex rounded-full bg-amber-300 px-6 py-3 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#15100a]">Return to marketplace ↗</Link>
    </section>
  );

  if (!items.length) return (
    <section className="rounded-3xl border border-dashed border-white/15 bg-white/[.025] px-6 py-16 text-center">
      <h1 className="text-2xl font-semibold">Your demo cart is empty.</h1>
      <p className="mt-3 text-sm text-white/45">Add a sample product before opening demo checkout.</p>
      <Link href="/shop" className="mt-7 inline-flex rounded-full bg-amber-300 px-6 py-3 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#15100a]">Browse products ↗</Link>
    </section>
  );

  return (
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_340px]">
      <section className="rounded-2xl border border-white/10 bg-[#191919] p-6 sm:p-8">
        <p className="text-[9px] font-bold uppercase tracking-[.2em] text-amber-300">Guest demo checkout</p>
        <h1 className="mt-3 text-3xl font-semibold">Review your sample order.</h1>
        <p className="mt-4 text-sm leading-6 text-white/50">This page demonstrates the checkout experience without collecting personal details or contacting a payment service.</p>
        <div className="mt-7 rounded-xl border border-amber-300/20 bg-amber-300/[.05] p-4 text-xs leading-6 text-amber-100/80">
          Demo only: Telebirr, CBE Birr, bank transfer and cash-on-delivery are not connected. Do not enter payment credentials or one-time codes.
        </div>
        <button type="button" onClick={placeSampleOrder} className="mt-8 w-full rounded-full bg-amber-300 px-6 py-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#15100a] transition hover:bg-white">Place sample order · no payment ↗</button>
        <Link href="/cart" className="mt-5 block text-center text-xs text-white/45 hover:text-white">← Back to cart</Link>
      </section>
      <aside className="h-fit rounded-2xl border border-amber-300/20 bg-[#191919] p-6">
        <p className="text-[9px] font-bold uppercase tracking-[.2em] text-amber-300">Demo order summary</p>
        <div className="mt-5 space-y-4">
          {items.map(item => <div key={item.slug} className="flex justify-between gap-3 text-xs"><span className="min-w-0 text-white/65">{item.title} × {item.quantity}</span><span className="shrink-0 text-white">{(item.priceETB * item.quantity).toLocaleString("en-ET")} ETB</span></div>)}
        </div>
        <div className="mt-5 flex justify-between border-t border-white/10 pt-4 text-sm font-bold"><span>Sample total</span><span className="text-amber-100">{total.toLocaleString("en-ET")} ETB</span></div>
        <p className="mt-4 text-[10px] leading-5 text-white/40">Illustrative prices only. No stock reservation, shipping, payment or real order is created.</p>
      </aside>
    </div>
  );
}
