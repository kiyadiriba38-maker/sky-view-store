import type { Metadata } from "next";
import WishlistPage from "@/components/storefront/wishlist-page";

export const metadata: Metadata = {
  title: "Wishlist | Sky View Store",
  robots: { index: false, follow: false, noarchive: true },
};

export default function WishlistRoute() {
  return <WishlistPage />;
}
