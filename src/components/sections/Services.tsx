import { BrainCircuit, Globe, type LucideIcon, Smartphone, Workflow } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceArt } from "@/components/ui/ServiceArt";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { type ServiceId, services } from "@/data/services";

const ICONS: Record<ServiceId, LucideIcon> = {
  web: Globe,
  system: Workflow,
  ai: BrainCircuit,
  mobile: Smartphone,
};

export function Services() {
  return (
    <section
      id="services"
      data-mood="ice"
      aria-labelledby="services-title"
      className="relative py-[clamp(7rem,14vw,12rem)]"
    >
      <div className="shell">
        <SectionHeading id="services-title" title="Turning Ideas Into Reality." />
        <ul className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service, index) => {
            const Icon = ICONS[service.id];
            return (
              <li key={service.id}>
                <Reveal delay={(index % 2) * 0.12} className="h-full">
                  <ServiceCard>
                    <ServiceArt id={service.id} />
                    <h3 lang="en" className="mt-8 flex items-start gap-3 font-display text-[1.65rem] leading-tight text-snow">
                      <Icon aria-hidden strokeWidth={1.25} className="mt-0.5 size-7 shrink-0 text-gold" />
                      {service.title}
                    </h3>
                    <p className="mt-4 font-mincho text-[1.05rem] leading-relaxed text-ice">{service.lead}</p>
                    <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/12 pt-6 text-[0.95rem] text-snow/90">
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </ServiceCard>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
