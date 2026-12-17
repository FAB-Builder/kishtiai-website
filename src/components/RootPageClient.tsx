"use client";

import { NextIntlClientProvider } from '@/i18n/client';
import enText from '../../public/locales/en.json';
import HomePage from "@/components/pages/HomePage";

export default function RootPageClient() {
  return (
    <NextIntlClientProvider locale="en" localizedText={enText}>
      <HomePage />
    </NextIntlClientProvider>
  );
}
