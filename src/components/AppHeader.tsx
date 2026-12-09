"use client";

import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { BRAND_NAME } from "@/lib/constants";
import { trackLinkClick } from "@/lib/analytics";

const AppHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border-subtle">
      <div className="container-wide">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/workspaces"
            className="flex items-center"
            aria-label={BRAND_NAME}
            onClick={() => trackLinkClick('logo', 'header', "/workspaces")}
          >
            <BrandLogo priority />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
