import Image from "next/image";
import { assets, brand } from "@/lib/brand";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Packaging() {
  return (
    <section className="section-pad bg-white">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <SectionLabel number="11" label="Packaging System" />
            <h2 className="section-title mt-8" data-reveal>
              The Unboxing Is Part of the Culture.
            </h2>
            <p className="body-text mt-6 max-w-xl" data-reveal>
              You were never meant to blend in. Own Your Walk.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3" data-stagger>
            {brand.packaging.map((item) => (
              <p className="m-0 rounded-xl border border-black/10 bg-cloud p-4 text-sm font-medium" data-stagger-item key={item}>
                {item}
              </p>
            ))}
          </div>
        </div>

        <figure className="relative mt-10 aspect-[1537/1023] max-h-[92svh] w-full overflow-hidden rounded-3xl bg-jet md:mt-14" data-reveal>
          <Image
            src={assets.packaging}
            alt="Full INDIKICKS packaging system with box, shopping bag, inserts, receipt, tags, stickers, and brand collateral"
            fill
            sizes="92vw"
            className="object-contain object-center md:object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
