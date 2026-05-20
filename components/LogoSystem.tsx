import Image from "next/image";
import { assets, brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function LogoSystem() {
  return (
    <section className="section-pad bg-cloud" id="system">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <div>
            <SectionLabel number="06" label="Logo System" />
            <h2 className="section-title mt-8" data-reveal>
              The Motion Mark.
            </h2>
            <p className="body-text mt-6 max-w-xl" data-reveal>
              The INDIKICKS™ logo combines a sharp wordmark with a forward-motion mark. The mark represents movement, direction, and kinetic identity.
            </p>
            <div className="mt-8 grid gap-3" data-stagger>
              {brand.logoRules.map((rule) => (
                <p className="border-b border-black/10 py-3 text-sm font-medium text-black/72" data-stagger-item key={rule}>
                  {rule}
                </p>
              ))}
            </div>
          </div>
          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[2rem] border border-black/10 bg-cloud p-10" data-reveal>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.06)_1px,transparent_1px),linear-gradient(0deg,rgba(0,0,0,0.06)_1px,transparent_1px)] bg-[size:42px_42px]" aria-hidden="true" />
            <Image
              src={assets.mark}
              alt="INDIKICKS motion mark"
              width={520}
              height={520}
              className="relative z-10 h-auto w-[82%] max-w-[560px] object-contain object-center"
            />
            {/* Replace /logos/motion-mark.svg with the final INDIKICKS symbol-only SVG if needed. */}
            <p className="label-text absolute bottom-6 left-6 z-10 text-black/58">Symbol-only motion mark</p>
          </div>
        </div>
      </div>
    </section>
  );
}
