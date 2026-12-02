"use client";

import { useState } from "react";

type CartLine = {
  slug: string;
  title: string;
  priceETB: number;
  image: string;
  quantity: number;
};

type AddState = "idle" | "added" | "limit" | "error";

function isCartLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const line = value as Partial<CartLine>;
  const safeImage = typeof line.image === "string" &&
    ((line.image.startsWith("/") && !line.image.startsWith("//")) || /^https:\/\//i.test(line.image));
  return typeof line.slug === "string" && line.slug.length > 0 && line.slug.length <= 180 &&
    typeof line.title === "string" && line.title.trim().length > 0 && line.title.length <= 240 &&
    safeImage &&
    typeof line.priceETB === "number" &&
    Number.isFinite(line.priceETB) &&
    line.priceETB >= 0 && line.priceETB <= 1_000_000_000 &&
    typeof line.quantity === "number" &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0 &&
    line.quantity <= 99;
}

export default function DemoAddToCart({
  product,
}: {
  product: Omit<CartLine, "quantity">;
}) {
  const [state, setState] = useState<AddState>("idle");

  const add = () => {
    if (
      typeof product.slug !== "string" || product.slug.length === 0 || product.slug.length > 180 ||
      typeof product.title !== "string" || !product.title.trim() || product.title.length > 240 ||
      typeof product.image !== "string" ||
      !((product.image.startsWith("/") && !product.image.startsWith("//")) || /^https:\/\//i.test(product.image)) ||
      !Number.isFinite(product.priceETB) ||
      product.priceETB < 0 || product.priceETB > 1_000_000_000
    ) {
      setState("error");
      return;
    }

    try {
      const stored: unknown = JSON.parse(localStorage.getItem("sv-demo-cart") || "[]");
      const current = Array.isArray(stored) ? stored.filter(isCartLine) : [];
      const existing = current.find((line) => line.slug === product.slug);
      if (existing && existing.quantity >= 99) {
        setState("limit");
        return;
      }
      const next = existing
        ? current.map((line) =>
            line.slug === product.slug
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          )
        : [...current, { ...product, quantity: 1 }];

      localStorage.setItem("sv-demo-cart", JSON.stringify(next));
      window.dispatchEvent(new Event("sv-demo-cart-change"));
      setState("added");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={add}
        aria-label={`Add ${product.title} to demo cart`}
        className="rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold text-[#17120b] transition hover:-translate-y-0.5 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-100 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
      >
        {state === "added"
          ? "Added to demo cart ✓"
          : state === "limit"
            ? "Quantity limit reached"
            : state === "error"
              ? "Could not add — try again"
            : "Add to demo cart"}
      </button>
      <span role="status" aria-live="polite" className="min-h-4 text-[11px] text-amber-100/75">
        {state === "added"
          ? "This sample item is in your demo cart."
          : state === "limit"
            ? "You can add up to 99 of each demo item."
            : state === "error"
              ? "Browser storage is unavailable or the sample item is invalid."
            : ""}
      </span>
    </div>
  );
}
