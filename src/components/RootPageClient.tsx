"use client";

import { NextIntlClientProvider } from '@/i18n/client';
import enText from '../../public/locales/en.json';
import HomePage from "@/components/pages/HomePage";
import DynamicSlugPage from "@/components/DynamicSlugPage";
import { usePathname } from "next/navigation";

export default function RootPageClient() {
  const pathname = usePathname();

  const segments = pathname?.split('?')[0].split('/').filter(Boolean) || [];
  const segmentsWithoutLocale = segments[0] === 'en' ? segments.slice(1) : segments;
  const slug = segmentsWithoutLocale.join('/');

  return (
    <NextIntlClientProvider locale="en" localizedText={enText}>
      {!slug ? <HomePage /> : <DynamicSlugPage slug={slug} />}
    </NextIntlClientProvider>
  );
}
