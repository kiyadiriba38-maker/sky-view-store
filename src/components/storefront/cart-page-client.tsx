"use client";

import { useCart } from "@payloadcms/plugin-ecommerce/client/react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

import type { Cart } from "@/payload-types";

import { DeleteItemButton, EditItemQuantityButton } from "@/components/shop/cart/cart-controls";
import { Price } from "@/components/shared/elements-ssr";
import { buildCartRows } from "@/lib/core/adapter";
import { resolveMediaUrl } from "@/lib/core/util";

type DemoCartLine = { slug: string; title: string; priceETB: number; image: string; quantity: number };
const DEMO_CART_KEY = "sv-demo-cart";

function readDemoCart(): DemoCartLine[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(DEMO_CART_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is DemoCartLine =>
      Boolean(item) && typeof item.slug === "string" && typeof item.title === "string" &&
      typeof item.image === "string" && (item.image.startsWith("/") || /^https:\/\//i.test(item.image)) &&
      typeof item.priceETB === "number" && Number.isFinite(item.priceETB) && item.priceETB >= 0 &&
      Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99
    );
  } catch { return []; }
}

export default function CartPageClient() {
  const { cart, clearCart } = useCart();
  const rows = useMemo(() => buildCartRows(cart), [cart]);
  const [demoItems, setDemoItems] = useState<DemoCartLine[]>([]);
  useEffect(() => {
    const refresh = () => setDemoItems(readDemoCart());
    refresh();
    window.addEventListener("sv-demo-cart-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("sv-demo-cart-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const quantity = rows.reduce((total, row) => total + Number(row.item.quantity ?? 0), 0);
  const subtotal = typeof cart?.subtotal === "number" ? cart.subtotal : 0;
  const demoSubtotal = demoItems.reduce((total, item) => total + item.priceETB * item.quantity, 0);
  const updateDemoQuantity = (slug: string, delta: number) => {
    const next = demoItems.map((item) => item.slug === slug ? { ...item, quantity: Math.max(1, Math.min(99, item.quantity + delta)) } : item);
    localStorage.setItem(DEMO_CART_KEY, JSON.stringify(next));
    setDemoItems(next);
    window.dispatchEvent(new Event("sv-demo-cart-change"));
  };
  const removeDemoItem = (slug: string) => {
    const next = demoItems.filter((item) => item.slug !== slug);
    localStorage.setItem(DEMO_CART_KEY, JSON.stringify(next));
    setDemoItems(next);
    window.dispatchEvent(new Event("sv-demo-cart-change"));
  };
  const clearDemoCart = () => {
    localStorage.removeItem(DEMO_CART_KEY);
    setDemoItems([]);
    window.dispatchEvent(new Event("sv-demo-cart-change"));
  };

  if (!rows.length && !demoItems.length) {
    return <div className="rounded-3xl border border-dashed border-white/15 bg-white/[.025] px-6 py-16 text-center"><p className="text-4xl">🛒</p><h2 className="mt-4 text-2xl font-semibold">Your cart is empty</h2><p className="mt-2 text-sm text-white/45">Explore the catalogue and add products to your cart.</p><Link href="/shop" className="mt-7 inline-flex rounded-full bg-amber-300 px-6 py-3 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#15100a] hover:bg-white">Continue shopping ↗</Link></div>;
  }

  return (
    <div className="space-y-8">
      {demoItems.length > 0 ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-amber-300">Sample listings · ETB</p><h2 className="mt-2 text-2xl font-semibold">Demo cart</h2><p className="mt-1 text-xs text-white/45">These sample items are not real products and do not represent live stock.</p></div>
            <button type="button" onClick={clearDemoCart} className="text-[9px] font-bold uppercase tracking-[.14em] text-white/45 hover:text-white">Clear demo cart</button>
          </div>
          <div className="space-y-3">
            {demoItems.map((item) => <article key={item.slug} className="flex flex-col gap-4 rounded-2xl border border-amber-300/15 bg-[#191919] p-4 sm:flex-row sm:items-center">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[.04]"><Image src={item.image} alt={item.title} fill unoptimized sizes="80px" className="object-cover" /></div>
              <div className="min-w-0 flex-1"><p className="font-semibold">{item.title}</p><p className="mt-2 text-sm font-bold text-amber-100">{item.priceETB.toLocaleString("en-ET")} ETB</p><p className="mt-1 text-[9px] text-white/35">DEMO LISTING · NOT FOR REAL PURCHASE</p></div>
              <div className="flex items-center justify-between gap-4 sm:justify-end"><div className="flex h-10 items-center gap-3 rounded-full border border-white/15 px-3"><button type="button" aria-label="Decrease quantity" onClick={() => updateDemoQuantity(item.slug,-1)} className="text-lg text-white/65 hover:text-white">−</button><span className="min-w-5 text-center text-sm">{item.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => updateDemoQuantity(item.slug,1)} className="text-lg text-white/65 hover:text-white">+</button></div><button type="button" onClick={() => removeDemoItem(item.slug)} className="text-[9px] font-bold uppercase tracking-[.12em] text-rose-200/70 hover:text-rose-100">Remove</button></div>
            </article>)}
          </div>
          <aside className="rounded-2xl border border-amber-300/20 bg-[#191919] p-6">
            <div className="flex justify-between text-sm text-white/55"><span>Demo items</span><span>{demoItems.reduce((sum,item)=>sum+item.quantity,0)}</span></div>
            <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-base font-bold"><span>Demo subtotal</span><span className="text-amber-100">{demoSubtotal.toLocaleString("en-ET")} ETB</span></div>
            <p className="mt-3 text-xs leading-5 text-white/40">No payment is collected. This checkout only creates a sample confirmation in this browser.</p>
            <Link href="/demo-checkout" className="mt-6 flex w-full justify-center rounded-full bg-amber-300 px-5 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#15100a] transition hover:bg-white">Continue to demo checkout ↗</Link>
          </aside>
        </section>
      ) : null}

      {rows.length > 0 ? (
        <section className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-3">
            {rows.map(({ item, data }, index) => {
              const { product, variant, isVariant, price, originalPrice } = data;
              const productWithDemoImage = product as typeof product & { demoImageUrl?: string | null; productImageUrl?: string | null };
              const image = product.meta?.image && typeof product.meta.image === "object"
                ? resolveMediaUrl(product.meta.image)
                : productWithDemoImage.demoImageUrl ?? productWithDemoImage.productImageUrl ?? null;
              return <article key={item.id ?? index} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#191919] p-4 sm:flex-row sm:items-center">
                <Link href={`/product/${product.slug}`} className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[.04]">{image ? <Image src={image} alt={product.title} fill unoptimized sizes="80px" className="object-cover" /> : <span className="grid h-full place-items-center text-2xl text-amber-200/40">✦</span>}</span><span className="min-w-0"><p className="font-semibold">{product.title}</p>
                  {isVariant && variant ? <p className="mt-1 text-xs text-white/45">{Array.isArray(variant.options) ? variant.options.map((option) => typeof option === "object" && option && "label" in option ? String(option.label) : null).filter(Boolean).join(" / ") : ""}</p> : null}
                  {typeof price === "number" ? <p className="mt-3 text-sm font-bold"><Price amount={price} /></p> : null}
                  {typeof originalPrice === "number" && originalPrice > (price ?? 0) ? <p className="text-xs text-white/35 line-through"><Price amount={originalPrice} /></p> : null}
                  </span>
                </Link>
                <div className="flex items-center justify-between gap-4 sm:justify-end"><div className="flex h-10 items-center gap-1 rounded-full border border-white/15 px-1"><EditItemQuantityButton item={item as NonNullable<Cart["items"]>[number]} type="minus" /><span className="min-w-6 text-center text-sm">{item.quantity}</span><EditItemQuantityButton item={item as NonNullable<Cart["items"]>[number]} type="plus" /></div><DeleteItemButton item={item as NonNullable<Cart["items"]>[number]} /></div>
              </article>;
            })}
          </div>
          <aside className="h-fit rounded-2xl border border-amber-300/20 bg-[#191919] p-6">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-amber-300">Order summary</p>
            <div className="mt-6 flex justify-between text-sm text-white/55"><span>Items</span><span>{quantity}</span></div>
            <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-base font-bold"><span>Subtotal</span><Price amount={subtotal} /></div>
            <p className="mt-4 text-xs leading-5 text-white/40">Shipping and final details are confirmed during the demo checkout.</p>
            <Link href="/checkout" className="mt-6 flex w-full justify-center rounded-full bg-amber-300 px-5 py-4 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#15100a] transition hover:bg-white">Continue to checkout ↗</Link>
            <button type="button" onClick={() => clearCart()} className="mt-4 w-full text-center text-[9px] font-bold uppercase tracking-[.15em] text-white/40 transition hover:text-white">Clear cart</button>
          </aside>
        </section>
      ) : null}
    </div>
  );
}
