import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

// Single partner tile. `featured` renders the larger title-sponsor treatment.
// `medium` renders a mid-size tile (e.g. Event Partner), smaller than `featured`.
export default function PartnerCard({ sponsor, featured = false, medium = false }) {
  const Wrapper = sponsor.website ? "a" : "div";
  const linkProps = sponsor.website
    ? { href: sponsor.website, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Wrapper
      {...linkProps}
      className={cn(
        "group relative block rounded-2xl text-center overflow-hidden bg-white border border-black/10",
        featured
          ? "px-8 py-6 transition-all duration-400 hover:-translate-y-1 shadow-[0_0_28px_-6px_rgba(255,92,0,0.35)] hover:shadow-[0_0_48px_-4px_rgba(155,147,255,0.85)] hover:border-[#9b93ff]"
          : "px-5 py-6 card-lift"
      )}
    >
      <span className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {sponsor.role && (
        <div className={cn(
          "mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary",
          featured && "text-xs"
        )}>
          {sponsor.role}
        </div>
      )}

      {sponsor.logo ? (
        <Image
          src={sponsor.logo}
          className={cn("mx-auto w-full", featured ? "h-32 sm:h-40 max-w-[420px]" : medium ? "h-16 sm:h-20 max-w-[240px]" : "h-12 max-w-[160px]")}
          fittingType="fit" />
      ) : (
        <div className={cn(
          "font-heading font-bold text-neutral-900 leading-snug",
          featured ? "text-2xl sm:text-3xl" : medium ? "text-lg" : "text-sm"
        )}>
          {sponsor.name}
        </div>
      )}
    </Wrapper>
  );
}