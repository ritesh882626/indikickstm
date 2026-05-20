import Image from "next/image";
import { assets, brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Audience() {
  return (
    <section className="section-pad bg-cloud">
      <div className="container-page">
        <SectionLabel number="12" label="Audience / Community" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div>
            <h2 className="section-title" data-reveal>
              Not Defined by Age. Defined by Mindset.
            </h2>
            <blockquote className="mt-8 max-w-xl font-sans text-2xl font-light italic leading-snug text-black/72 md:text-4xl" data-reveal>
              “I want to wear something that reflects who I am.”
            </blockquote>
          </div>
          <div className="flex flex-wrap gap-2" data-stagger>
            {brand.audience.map((item) => (
              <span className="rounded-full border border-black/12 bg-white px-4 py-2 text-sm font-medium" data-stagger-item key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <figure className="relative mt-12 min-h-[360px] overflow-hidden rounded-3xl bg-stone md:min-h-[580px]" data-reveal>
          <Image src={assets.modelOne} alt="INDIKICKS community of young creatives wearing sneakers and streetwear" fill sizes="92vw" className="object-cover object-center" />
        </figure>
      </div>
    </section>
  );
}
