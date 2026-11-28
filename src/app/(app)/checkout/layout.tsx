import type { ReactNode } from "react";
import type { Metadata } from "next";

import { SonnerProvider } from "@/lib/providers/sonner";

export const metadata: Metadata = {
  robots: { index: false, follow: false, noarchive: true },
};

export default async function CheckoutLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <SonnerProvider />
      {children}
    </>
  );
}
