import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PartnerCard from "@/components/PartnerCard";
import { TierLabel } from "@/components/PartnersSection";

const FEATURED_TIERS = ["Title Sponsor", "Event Partner"];

// About SSR partner categories: Title Sponsor + Event Partner featured side by side, then Official Partners.
export default function AboutPartners() {
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    base44.entities.Sponsor.list("order", 200).then(setSponsors).catch(() => {});
  }, []);

  const featured = FEATURED_TIERS
    .map((tier) => ({ tier, items: sponsors.filter((s) => s.tier === tier) }))
    .filter((t) => t.items.length);
  const official = sponsors.filter((s) => s.tier === "Official Partners");
  if (!sponsors.length) return null;

  return (
    <section id="partners" className="relative py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading align="center" eyebrow="Our Partners" title="The partners behind SSR" />
        <div className="mt-14 grid md:grid-cols-2 gap-8 mx-auto max-w-4xl">
          {featured.map((t, i) => (
            <Reveal key={t.tier} delay={i * 80} className={featured.length === 1 ? "md:col-span-2 mx-auto w-full max-w-xl" : ""}>
              <TierLabel>{t.tier}</TierLabel>
              <div className="mt-5 grid gap-4">
                {t.items.map((s) => <PartnerCard key={s.id} sponsor={s} featured />)}
              </div>
            </Reveal>
          ))}
        </div>
        {official.length > 0 && (
          <Reveal className="mt-16">
            <TierLabel>Official Partners</TierLabel>
            <div className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-4">
              {official.map((s) => (
                <div key={s.id} className="w-[calc(50%-0.5rem)] sm:w-56">
                  <PartnerCard sponsor={s} />
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}