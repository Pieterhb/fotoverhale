import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        // Default: allow search engines, AI search/fetchers, approved AI training
        // (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, Meta-ExternalAgent),
        // and AhrefsBot / SemrushBot.
        userAgent: "*",
        allow: "/",
        disallow: "/cdn-cgi/",
      },
      // Block aggressive / bulk-dataset AI crawlers
      { userAgent: "Bytespider", disallow: "/" },
      { userAgent: "CCBot", disallow: "/" },
      // Block unnecessary commercial SEO / scraping crawlers
      { userAgent: "BLEXBot", disallow: "/" },
      { userAgent: "MJ12bot", disallow: "/" },
      { userAgent: "DotBot", disallow: "/" },
      { userAgent: "DataForSeoBot", disallow: "/" },
    ],
    sitemap: "https://fotoverhale.softcoverbooks.co.za/sitemap.xml",
  };
}
