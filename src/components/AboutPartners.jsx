import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/Reveal";
import PartnerCard from "@/components/PartnerCard";
import { TierLabel } from "@/components/PartnersSection";

// About SSR partners: centered tiers in descending scale — Title Sponsor, Event Partner, Official Partners.
export default function AboutPartners() {
  const [sponsors, setSponsors] = useState([]);

  useEffect(() => {
    base44.entities.Sponsor.list("order", 200).then(setSponsors).catch(() => {});
  }, []);

  const byTier = (tier) => sponsors.filter((s) => s.tier === tier);
  const title = byTier("Title Sponsor");
  const event = byTier("Event Partner");
  const official = byTier("Official Partners");
  if (!sponsors.length) return null;

  return (
    <section id="partners" className="relative py-20 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative rounded-3xl border border-white/10 bg-card/40 px-5 py-16 sm:px-12 sm:py-20">
          <span className="pointer-events-none absolute inset-3 sm:inset-5 rounded-2xl border border-[hsl(var(--gold)/0.18)]" />

          <Reveal className="relative text-center">
            <h2 className="mx-auto max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1]">
              The partners <span className="text-gradient-ignite">behind SSR</span>
            </h2>
            <div className="mx-auto mt-7 h-0.5 w-20 bg-[hsl(var(--gold))]" />
          </Reveal>

          {title.length > 0 && (
            <Reveal delay={110} className="relative mt-16 flex flex-col items-center">
              <TierLabel>Title Sponsor</TierLabel>
              <div className="mt-6 grid w-full max-w-[680px] gap-4">
                {title.map((s) => <PartnerCard key={s.id} sponsor={s} featured />)}
              </div>
            </Reveal>
          )}

          {event.length > 0 && (
            <Reveal delay={220} className="relative mt-14 flex flex-col items-center">
              <TierLabel>SSR Co-creator &amp; Core Partner</TierLabel>
              <div className="mt-5 flex w-full flex-wrap justify-center gap-4">
                {event.map((s) => (
                  <div key={s.id} className="w-full max-w-[360px]">
                    <PartnerCard sponsor={s} medium />
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {official.length > 0 && (
            <Reveal delay={330} className="relative mt-16">
              <TierLabel>Official Partner</TierLabel>
              <div className="mt-6 border-y border-[hsl(var(--gold)/0.35)] py-8">
                <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                  {official.map((s) => (
                    <div key={s.id} className="w-[calc(50%-0.5rem)] sm:w-48">
                      <PartnerCard sponsor={s} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}