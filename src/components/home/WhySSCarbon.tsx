import { Boxes, Factory, Layers, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const PILLARS = [
  {
    icon: Layers,
    title: "Multiple Product Grades",
    description:
      "Supplied in distinct PI, TR, and CO (Coated) grades so technical purchasing teams can evaluate the right material match for internal trials.",
  },
  {
    icon: Boxes,
    title: "Powder and Bead Forms",
    description:
      "Available in both fine Powder and structured Beads forms to align with different dispersion, dosing, and bulk-handling lines.",
  },
  {
    icon: Factory,
    title: "Industrial Applications",
    description:
      "Focused on B2B manufacturers across tyres, conveyor belts, paints and coatings, printing inks, and plastic masterbatch.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Approach",
    description:
      "Supported by structured grade-testing parameters and ISO 9001:2015 certification as noted on supplied product packaging.",
  },
];

export function WhySSCarbon() {
  return (
    <section className="bg-white text-[#101316] py-20 md:py-24 lg:py-28 border-b border-[#DCDCD6]">
      <Container>
        <Reveal className="max-w-3xl mb-14">
          <SectionHeading
            eyebrow="Why SS Carbon"
            title="Industrial Focus. Quality Mindset. Responsible Materials."
            description="Built for procurement managers, production engineers, and technical buyers seeking transparent material representation and reliable B2B dialogue."
            tone="light"
            accent="green"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DCDCD6]">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal
                key={pillar.title}
                delay={idx * 0.06}
                className="border-r border-b border-[#DCDCD6] p-7 lg:p-8 flex flex-col justify-between bg-white hover:bg-[#F5F5F1]/60 transition-colors"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCDCD6] bg-[#F5F5F1] text-[#101316] mb-6">
                    <Icon className="h-5 w-5 stroke-[1.75]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#101316]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5457]">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-[#ECECE7] text-[11px] font-semibold uppercase tracking-[0.15em] text-[#646B6E]">
                  Pillar 0{idx + 1}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
