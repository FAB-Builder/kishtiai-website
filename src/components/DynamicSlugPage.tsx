"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { usePageBySlug } from "@/hooks/usePageBySlug";
import Footer from "./Footer";
import Header from "./Header";
import { NotFoundContent } from "./NotFoundContent";
import { PageMetadata } from "./PageMetadata";
import { SectionContent } from "./SectionContent";

/** Loads the PagePilot page for the current URL in the browser; shows the 404 message if there is none. */
const DynamicSlugPage = () => {
  const pathname = usePathname();
  // PagePilot slugs include the locale ("en/privacy"), so the path is used as is.
  const slug = (pathname ?? "").replace(/^\/+|\/+$/g, "");

  const { data, loading } = usePageBySlug(slug, !!slug);
  const pageData = data?.page;
  const pageTitle = pageData?.metaTitle || pageData?.title;

  // The exported 404 page already has a <title>, and browsers use the first one.
  useEffect(() => {
    if (pageTitle) document.title = pageTitle;
  }, [pageTitle]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="mt-4 text-sm font-medium text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-clip">
      <Header />
      {pageData ? (
        <>
          <PageMetadata
            description={pageData.metaDescription}
            imageUrl={pageData.metaImageUrl}
          />
          <div className="pt-20">
            <SectionContent editor={pageData.editor} sections={pageData.sections || []} />
          </div>
        </>
      ) : (
        <NotFoundContent />
      )}
      <Footer />
      {pageData?.bodyBottom && (
        <div dangerouslySetInnerHTML={{ __html: pageData.bodyBottom }} />
      )}
    </main>
  );
};

export default DynamicSlugPage;
