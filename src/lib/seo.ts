import type { Metadata } from "next";
import enText from "../../public/locales/en.json";
import { BRAND_NAME, SITE_URL } from "./constants";

export { SITE_URL };

const seoByLocale = {
  en: { ...enText.home.seo, ogLocale: "en_IN" },
};

export function homeMetadata(locale: keyof typeof seoByLocale, canonicalPath = `/${locale}`): Metadata {
  const seo = seoByLocale[locale];
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords.split(",").map((k) => k.trim()),
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: "/en",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      url: canonicalPath,
      siteName: BRAND_NAME,
      title: seo.title,
      description: seo.description,
      locale: seo.ogLocale,
      images: [{ url: "/logo-mark.png", width: 192, height: 192, alt: BRAND_NAME }],
    },
    twitter: {
      card: "summary",
      title: seo.title,
      description: seo.description,
    },
  };
}
