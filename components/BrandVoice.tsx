import { brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function BrandVoice() {
  return (
    <section className="section-pad border-y border-black/10 bg-white" id="voice">
      <div className="container-page">
        <SectionLabel number="13" label="Brand Voice" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="section-title" data-reveal>
              Say Less. Mean More.
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2" data-stagger>
              <div data-stagger-item>
                <p className="label-text text-energy">Write like</p>
                {brand.voiceRules.write.map((item) => (
                  <p className="m-0 border-b border-black/10 py-2 text-sm" key={item}>{item}</p>
                ))}
              </div>
              <div data-stagger-item>
                <p className="label-text text-energy">Never write like</p>
                {brand.voiceRules.never.map((item) => (
                  <p className="m-0 border-b border-black/10 py-2 text-sm" key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-cloud p-6 md:p-10" data-reveal>
            <div className="marquee font-display text-[clamp(2rem,6vw,5.5rem)] font-black uppercase leading-none">
              <div className="marquee-track">
                {[...brand.copyBank, ...brand.copyBank, ...brand.copyBank].map((line, index) => (
                  <span key={`${line}-${index}`}>{line}</span>
                ))}
              </div>
            </div>
            <div className="mt-8 grid gap-3">
              {brand.copyBank.slice(0, 4).map((line) => (
                <p className="m-0 border-t border-black/10 pt-3 text-black/68" key={line}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
