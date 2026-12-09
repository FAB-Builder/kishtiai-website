import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PreviewPageContent } from "@/components/PreviewPageContent";
import { NextIntlClientProvider } from "@/i18n/client";
import { AHD_HOST } from "@/lib/constants";
import { fetchPageBySlug, type PageData } from "@/lib/utils";
import axios from "axios";
import { notFound } from "next/navigation";
import enMessages from "../../../public/locales/en.json";

const TENANT_API = AHD_HOST;

/**
 * Static export needs at least one param. While the PagePilot tenant has no pages yet,
 * this placeholder is exported as a 404; real pages replace it on the next build.
 */
const EMPTY_TENANT_PLACEHOLDER = "__no-cms-pages__";

type PageProps = {
  params: Promise<{ slug?: string[] }>;
};

async function loadPage(pathName: string): Promise<PageData | null> {
  if (pathName === EMPTY_TENANT_PLACEHOLDER) return null;
  try {
    const pageJson = await fetchPageBySlug(pathName);
    return pageJson?.page ?? null;
  } catch (error) {
    console.error(`CMS page "${pathName}" could not be loaded`, error);
    return null;
  }
}

export default async function CmsPage({ params }: PageProps) {
  const { slug = [] } = await params;
  const pathName = slug.join("/");
  const pageData = await loadPage(pathName);
  if (!pageData) notFound();

  return (
    <NextIntlClientProvider locale="en" localizedText={enMessages}>
      <link rel="stylesheet" href="https://pagepilot.fabbuilder.com/pagePilotStyles.css" />

      <main className="min-h-screen bg-background text-foreground overflow-x-clip">
        <Header localeOverride="en" />
        <PreviewPageContent
          initialPageData={pageData}
          slugPath={pathName}
          footer={<Footer localeOverride="en" />}
        />
      </main>
    </NextIntlClientProvider>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { slug = [] } = await params;
  const pageData = await loadPage(slug.join("/"));
  if (!pageData) return {};

  return {
    title: pageData.metaTitle || pageData.title,
    description: pageData.metaDescription || pageData.title,
    openGraph: {
      title: pageData.metaTitle || pageData.title,
    },
  };
}

export async function generateStaticParams() {
  let pagesFromServer: { slug: string }[] = [];
  try {
    const response = await axios.get(`${TENANT_API}/page`, {
      params: { filter: {}, offset: 0, limit: 1000 },
    });
    pagesFromServer = response.data?.rows ?? [];
  } catch (error) {
    console.error("Could not list PagePilot pages", error);
  }

  console.log(`Rendering ${pagesFromServer.length} PagePilot pages`);

  if (pagesFromServer.length === 0) {
    return [{ slug: [EMPTY_TENANT_PLACEHOLDER] }];
  }
  return pagesFromServer.map((page) => ({ slug: page.slug.split("/") }));
}
