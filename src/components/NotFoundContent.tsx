"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLocale, useTranslations } from "@/i18n/client";

export function NotFoundContent() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-20 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-semibold">{t("notFound.title")}</h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t("notFound.description")}</p>
      <Button asChild className="mt-8">
        <Link href={`/${locale}`}>{t("notFound.action")}</Link>
      </Button>
    </section>
  );
}
