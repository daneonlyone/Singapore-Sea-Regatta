import { useEffect, useState } from "react";
import { Compass, Building2, HeartHandshake } from "lucide-react";
import { base44 } from "@/api/base44Client";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { Image } from "@/components/ui/image";

const PARTNER_LOGO = "https://media.base44.com/images/public/6a635ab4e57d550e514135e7/4c91f5385_WebsiteLogoResizing11.png";

const DEFAULT_DESCRIPTION = "IHH Healthcare has been part of Singapore Sea Regatta since its earliest conversations. Working alongside the SSR organising team, IHH helped shape the event's purpose of pairing elite dragon boat racing with health advocacy, and continues to provide the foundational infrastructure and support that allow each edition to grow. Their role reaches well beyond a single race weekend.";

const PILLARS = [
  { icon: Compass, title: "Shaping the vision", text: "Helped shape SSR's purpose of uniting sport and health advocacy from the start." },
  { icon: Building2, title: "Foundational infrastructure", text: "Provides the healthcare expertise, resources and backbone each edition is built on." },
  { icon: HeartHandshake, title: "Year-round commitment", text: "Supports SSR's community and health causes beyond race day, edition after edition." }
];

// Recognises SSR's co-creator and core partner. Copy is editable via SiteText key "about_cocreator".
export default function CoCreatorSection() {
  const [text, setText] = useState(null);
  useEffect(() => {base44.entities.SiteText.filter({ key: "about_cocreator" }).then((r) => setText(r[0] || null)).catch(() => {});}, []);

  return (
    <section id="co-creator-core-partner" className="relative py-20 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <SectionHeading
              eyebrow={text?.eyebrow || "SSR Co-creator & Core Partner"}
              title={text?.title || "Built together with IHH Healthcare"}
              description={text?.description || DEFAULT_DESCRIPTION} />
          </div>
          <Reveal className="lg:col-span-2">
            <div className="rounded-3xl bg-white p-10 flex items-center justify-center aspect-[4/3]">
              <Image src={text?.image || PARTNER_LOGO} alt="IHH Healthcare logo" className="w-full h-full" fittingType="fit" />
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {PILLARS.map(({ icon: Icon, title, text: body }, i) =>
          <Reveal key={title} delay={i * 100} className="h-full">
              <div className="glass card-lift rounded-2xl p-6 h-full">
                <Icon className="w-7 h-7 text-primary mb-4" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-foreground/70 leading-relaxed">{body}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);
}