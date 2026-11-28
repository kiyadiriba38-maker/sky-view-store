import type { MetadataRoute } from "next";
import appConfig from "@/lib/core/config";

export default function robots(): MetadataRoute.Robots {
  return {
    host: appConfig.BASE_URL,
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/shop", "/categories", "/category/", "/product/", "/deals", "/about", "/help"],
        disallow: [
          "/admin",
          "/api/",
          "/account",
          "/cart",
          "/checkout",
          "/demo-cart",
          "/demo-checkout",
          "/demo-orders",
          "/seller",
          "/wishlist",
          "/compare",
          "/preview/",
        ],
      },
    ],
    sitemap: `${appConfig.BASE_URL}/sitemap.xml`,
  };
}
