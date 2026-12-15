import { useEffect, useState } from "react";
import { Compass, Building2, HeartHandshake } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Image } from "@/components/ui/image";

const PILLAR_KEYS = ["about_cocreator_pillar_1", "about_cocreator_pillar_2", "about_cocreator_pillar_3"];
const PILLAR_ICONS = [Compass, Building2, HeartHandshake];

// Recognises SSR's co-creator and core partner. All copy and the logo are
// edited from the dashboard via SiteText keys "about_cocreator" and "about_cocreator_pillar_1..3".
export default function CoCreatorSection() {
  const [texts, setTexts] = useState(null);

  useEffect(() => {
    base44.entities.SiteText.filter({ key: { $in: ["about_cocreator", ...PILLAR_KEYS] } })
      .then((rows) => setTexts(Object.fromEntries(rows.map((r) => [r.key, r]))))
      .catch(() => setTexts({}));
  }, []);

  const main = texts?.about_cocreator;
  if (!main) return null;
  const pillars = PILLAR_KEYS.map((k, i) => ({ ...texts[k], Icon: PILLAR_ICONS[i] })).filter((p) => p.title);

  return (
    <section id="co-creator-core-partner" className="relative py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className={main.image ? "lg:col-span-3" : "lg:col-span-5"}>
            <SectionHeading eyebrow={main.eyebrow} title={main.title} description={main.description} />
          </div>
          {main.image &&
          <Reveal className="lg:col-span-2">
              <div className="rounded-3xl bg-white p-10 flex items-center justify-center aspect-[4/3]">
                <Image src={main.image} alt={`${main.title || "Co-creator"} logo`} className="w-full h-full" fittingType="fit" />
              </div>
            </Reveal>
          }
        </div>
        {pillars.length > 0 &&
        <div className="mt-12 grid md:grid-cols-3 gap-5">
            {pillars.map(({ Icon, title, description, key }, i) =>
          <Reveal key={key} delay={i * 100} className="h-full">
                <div className="glass card-lift rounded-2xl p-6 h-full">
                  <Icon className="w-7 h-7 text-primary mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                  {description && <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{description}</p>}
                </div>
              </Reveal>
          )}
          </div>
        }
      </div>
    </section>);
}