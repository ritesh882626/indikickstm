import { brand } from "@/lib/brand";
import BrandCard from "@/components/ui/BrandCard";
import SectionLabel from "@/components/ui/SectionLabel";
import SwipeCards from "@/components/ui/SwipeCards";

export default function BrandStory() {
  return (
    <section className="section-pad border-y border-black/10 bg-white" id="story">
      <div className="container-page">
        <SectionLabel number="04" label="Brand Story" />
        <h2 className="section-title mt-8 max-w-4xl" data-reveal>
          Born in the Gap.
        </h2>
        <p className="body-text mt-6 max-w-3xl" data-reveal>
          For years, Indian sneaker culture looked outward for inspiration. INDIKICKS™ was created to bridge the gap between global sneaker ambition and authentic Indian youth identity.
        </p>
        <div className="relative mt-12 lg:pt-8">
          <div className="hidden h-px w-full bg-black/15 lg:block" data-reveal />
          <SwipeCards className="lg:grid-cols-3 lg:gap-8">
            {brand.storyCards.map((card, index) => (
              <div className="min-w-[82vw] snap-start md:min-w-0" key={card.title}>
                <BrandCard title={card.title} copy={card.copy} index={`0${index + 1}`} />
              </div>
            ))}
          </SwipeCards>
        </div>
      </div>
    </section>
  );
}
