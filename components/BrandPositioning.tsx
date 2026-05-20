import { brand } from "@/lib/brand";
import BrandCard from "@/components/ui/BrandCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SwipeCards from "@/components/ui/SwipeCards";

export default function BrandPositioning() {
  return (
    <section className="section-pad bg-cloud">
      <div className="container-page">
        <SectionLabel number="03" label="Brand Positioning" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <h2 className="section-title" data-reveal>
            Premium Without Pretence.
          </h2>
          <p className="body-text max-w-2xl" data-reveal>
            INDIKICKS™ is built for a generation that does not need fashion to shout. It needs it to mean something.
          </p>
        </div>
        <SwipeCards className="mt-12 items-stretch md:grid-cols-2 lg:grid-cols-4" >
          {brand.positioningCards.map((card, index) => (
            <div className="h-full min-w-[78vw] snap-start md:min-w-0" key={card}>
              <BrandCard title={card} index={`0${index + 1}`} />
            </div>
          ))}
        </SwipeCards>
      </div>
    </section>
  );
}
