import Image from "next/image";
import { assets, brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function VisualLanguage() {
  return (
    <section className="section-pad bg-white" id="visual-language">
      <div className="container-page">
        <SectionLabel number="09" label="Visual Language" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <h2 className="section-title" data-reveal>
            Cinematic Street Identity.
          </h2>
          <div className="grid grid-cols-2 gap-2 text-sm text-black/66 md:grid-cols-4" data-stagger>
            {brand.visualLanguage.map((item) => (
              <p className="m-0 border-t border-black/12 pt-3" data-stagger-item key={item}>
                {item}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.55fr] lg:items-end">
          <figure className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-stone md:aspect-[16/10]" data-reveal>
            <Image
              src={assets.modelTwo}
              alt="Boy roaming through an urban street wearing INDIKICKS-inspired streetwear"
              fill
              sizes="(max-width: 768px) 100vw, 62vw"
              className="object-cover object-center"
              data-parallax
            />
          </figure>
          <div className="grid gap-3 text-sm text-black/64 lg:pb-6" data-stagger>
            <p className="label-text text-energy" data-stagger-item>Campaign note</p>
            <p className="m-0 border-t border-black/10 pt-4 leading-7" data-stagger-item>
              Keep the frame cinematic and street-led. The person carries the culture; product imagery stays in product sections.
            </p>
            <p className="m-0 border-t border-black/10 pt-4 leading-7" data-stagger-item>
              Use natural shadow, architectural streets, and movement without turning the image into sportswear theatre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
