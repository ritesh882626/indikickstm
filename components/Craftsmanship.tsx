import Image from "next/image";
import { assets, brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";
import SwipeCards from "@/components/ui/SwipeCards";

export default function Craftsmanship() {
  return (
    <section className="section-pad bg-cloud" id="product">
      <div className="container-page">
        <SectionLabel number="10" label="Product & Craftsmanship" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start" data-reveal>
            <h2 className="section-title">Made With Intention.</h2>
            <figure className="relative mt-8 aspect-[1.9/1] w-full">
              <Image src={assets.productSide} alt="INDIKICKS product side view with clean silhouette and motion mark" fill sizes="(max-width: 1024px) 92vw, 42vw" className="object-contain object-center" />
            </figure>
          </div>
          <SwipeCards className="md:grid-cols-2">
            {brand.craft.map((item, index) => (
              <article className="min-w-[76vw] snap-start rounded-2xl border border-black/10 bg-white/60 p-6 md:min-w-0 lg:p-8" data-stagger-item key={item}>
                <span className="label-text text-energy">0{index + 1}</span>
                <h3 className="mt-12 font-display text-2xl font-black uppercase leading-none">{item}</h3>
              </article>
            ))}
          </SwipeCards>
        </div>
      </div>
    </section>
  );
}
