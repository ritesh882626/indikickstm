import { brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Represents() {
  return (
    <section className="section-pad bg-cloud">
      <div className="container-page">
        <SectionLabel number="05" label="What INDIKICKS Represents" />
        <h2 className="section-title mt-8" data-reveal>
          What We Walk For.
        </h2>
        <div className="mt-12 border-t border-black/15" data-stagger>
          {brand.values.map(([left, right]) => (
            <div
              className="grid gap-2 border-b border-black/15 py-5 font-display text-[clamp(1.55rem,5vw,4.7rem)] font-black uppercase leading-none md:grid-cols-[1fr_auto_1fr] md:items-center"
              data-stagger-item
              key={left}
            >
              <span>{left}</span>
              <span className="text-base font-bold text-energy md:px-8">over</span>
              <span className="text-black/32 md:text-right">{right}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
