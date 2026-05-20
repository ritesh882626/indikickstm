import Image from "next/image";
import TypewriterText from "@/components/ui/TypewriterText";

const phrases = [
  "Walk in your own direction.",
  "Not made to fit in.",
  "Same city. Different walk.",
  "Own Your Walk.",
  "This is not hype. This is identity.",
];

export default function StreetsRemember() {
  return (
    <section className="bg-cloud py-8 md:py-12" aria-label="INDIKICKS streets that remember you">
      <div className="container-page">
        <figure
          className="relative h-[50vh] max-h-[88svh] w-full overflow-hidden rounded-3xl bg-jet md:aspect-[1672/941] md:h-auto"
          data-reveal
        >
          <Image
            src="/images/streets-remember.webp"
            alt="Black and white aerial night street view representing modern Indian street movement"
            fill
            sizes="92vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
          <figcaption className="absolute left-5 top-5 z-10 font-display text-xs font-black uppercase tracking-[0.28em] text-white md:left-8 md:top-8">
            INDIKICKS™
          </figcaption>
          <div className="absolute inset-0 z-10 flex items-center justify-center px-4 text-center">
            <TypewriterText
              phrases={phrases}
              className="inline-block max-w-[90vw] overflow-hidden break-words text-center font-display text-[clamp(1.65rem,8vw,6.25rem)] font-black uppercase leading-none tracking-tight text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
