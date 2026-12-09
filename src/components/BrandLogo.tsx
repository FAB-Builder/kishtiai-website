import Image from "next/image";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /** "inline" is the header lockup; "stacked" adds the tagline under the name. */
  variant?: "inline" | "stacked";
  /** Use on dark surfaces. */
  inverted?: boolean;
  className?: string;
  priority?: boolean;
}

/** Kisti AI mark (cropped from the brand sheet) with the name set as live text. */
const BrandLogo = ({ variant = "inline", inverted = false, className, priority }: BrandLogoProps) => {
  const stacked = variant === "stacked";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/logo-mark.png"
        alt=""
        width={192}
        height={192}
        className={stacked ? "h-11 w-11" : "h-8 w-8"}
        priority={priority}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-tight",
            stacked ? "text-2xl" : "text-xl",
            inverted ? "text-white" : "text-brand-ink",
          )}
        >
          {BRAND_NAME}
        </span>
        {stacked && (
          <span className={cn("mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em]", inverted ? "text-white/60" : "text-primary")}>
            {BRAND_TAGLINE}
          </span>
        )}
      </span>
    </span>
  );
};

export default BrandLogo;
