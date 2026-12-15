import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PartnerCard from "@/components/PartnerCard";

const FEATURED_TIERS = ["Title Sponsor", "Event Partner"];

export default function PartnersSection({ sponsors, cta }) {
  const featured = FEATURED_TIERS
    .map((tier) => ({ tier, items: sponsors.filter((s) => s.tier === tier) }))
    .filter((t) => t.items.length);
  const official = sponsors.filter((s) => s.tier === "Official Partners");
  const rest = official.length ? [{ tier: "Official Partners", items: official }] : [];

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          align="center"
          eyebrow="Our Partners"
          title={<>Powered by a <span className="text-gradient-ignite">community</span></>}
          description="From title sponsor to community supporters — the organisations propelling Singapore Sea Regatta forward." />

        {cta && <Reveal className="mt-8 text-center" delay={100}>{cta}</Reveal>}

        {featured.length > 0 && (
          <div className="mt-14 grid md:grid-cols-2 gap-8 mx-auto max-w-4xl">
            {featured.map((t, i) => (
              <Reveal key={t.tier} delay={i * 80} className={featured.length === 1 ? "md:col-span-2 mx-auto w-full max-w-xl" : ""}>
                <div className="text-center">
                  <TierLabel>{t.tier}</TierLabel>
                  <div className="mt-5 grid gap-4">
                    {t.items.map((s) => (
                      <PartnerCard key={s.id} sponsor={s} featured />
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-16 space-y-14">
          {rest.map((t, i) => (
            <Reveal key={t.tier} delay={i * 80}>
              <TierLabel>{t.tier}</TierLabel>
              <div className="mt-5 flex flex-wrap justify-center gap-3 sm:gap-4">
                {t.items.map((s) => (
                  <div key={s.id} className="w-[calc(50%-0.5rem)] sm:w-56">
                    <PartnerCard sponsor={s} />
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TierLabel({ children }) {
  return (
    <div className="flex items-center gap-3 justify-center">
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-primary/60" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">{children}</span>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-primary/60" />
    </div>
  );
}