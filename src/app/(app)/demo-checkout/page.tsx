import type { Metadata } from "next";

import DemoCheckoutClient from "@/components/storefront/demo-checkout-client";
import { StorefrontShell } from "@/components/storefront/storefront-pages";

export const metadata: Metadata = {
  title: "Demo checkout | Sky View Store",
  description: "Review a sample marketplace order. No real payment or delivery is involved.",
  robots: { index: false, follow: false },
};

export default function DemoCheckoutPage() {
  return (
    <StorefrontShell
      eyebrow="Guest checkout / demo"
      title="Complete your sample order."
      description="Explore the checkout flow with demo listings. No payment details or personal information are collected."
    >
      <DemoCheckoutClient />
    </StorefrontShell>
  );
}
