import type { Metadata } from "next"

import { site } from "@/lib/site"

/** Title, description, address and sharing card for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "iFortigo field sales app" }],
    },
  }
}
