import type { Metadata } from "next";
import DynamicSlugPage from "@/components/DynamicSlugPage";
import { NextIntlClientProvider } from "@/i18n/client";
import enText from "../../public/locales/en.json";

export const metadata: Metadata = {
  title: enText.notFound.title,
};

/**
 * Exported as 404.html, which Firebase Hosting serves for every URL without a static file.
 * Pages published in PagePilot after the last deploy land here, so look the URL up
 * through the API first and only show the 404 message when PagePilot doesn't have it.
 */
export default function NotFound() {
  return (
    <NextIntlClientProvider locale="en" localizedText={enText}>
      <link rel="stylesheet" href="https://pagepilot.fabbuilder.com/pagePilotStyles.css" />
      <DynamicSlugPage />
    </NextIntlClientProvider>
  );
}
