import { brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function ColorSystem() {
  return (
    <section className="section-pad border-y border-black/10 bg-white">
      <div className="container-page">
        <SectionLabel number="07" label="Color System" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1fr]">
          <h2 className="section-title" data-reveal>
            Color With Restraint.
          </h2>
          <p className="body-text max-w-2xl" data-reveal>
            White and black dominate the system. Red acts as controlled energy. Grey supports structure, contrast, and calm.
          </p>
        </div>
        <div className="snap-scroll -mx-5 mt-12 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-6 md:px-0" data-stagger>
          {brand.colors.map((color) => (
            <article className="min-w-[180px] snap-start overflow-hidden rounded-2xl border border-black/10 bg-cloud md:min-w-0" data-stagger-item key={color.name}>
              <div className="h-36" style={{ backgroundColor: color.value }} />
              <div className="p-4">
                <h3 className="font-display text-sm font-black uppercase">{color.name}</h3>
                <p className="mt-2 text-xs text-black/58">{color.value}</p>
                <p className="label-text mt-4 text-energy">{color.use} use</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
