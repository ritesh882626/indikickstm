import Image from "next/image";

export default function PosterBreak() {
  return (
    <section className="bg-cloud py-6 md:py-10" aria-label="INDIKICKS metro poster campaign">
      <div className="container-page">
        <figure
          className="relative mx-auto h-[50vh] max-h-[92svh] w-full overflow-hidden rounded-3xl border border-black/10 bg-jet md:aspect-[1624/969] md:h-auto"
          data-reveal
        >
          <Image
            src="/images/metro-poster-break.webp"
            alt="INDIKICKS Own Your Walk metro station poster campaign"
            fill
            sizes="92vw"
            className="object-cover object-center"
          />
        </figure>
      </div>
    </section>
  );
}
