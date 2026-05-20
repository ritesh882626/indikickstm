import Image from "next/image";
import { assets, brand } from "@/lib/brand";

export default function Hero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-cloud pt-24 md:pt-28">
      <div className="grain absolute inset-x-0 top-0 h-[72svh] bg-[radial-gradient(circle_at_68%_45%,rgba(0,0,0,0.15),transparent_30%),linear-gradient(135deg,rgba(0,0,0,0.11),transparent_46%)]" />
      <div className="container-page relative grid min-h-[calc(100svh-7rem)] content-center gap-8 pb-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="relative z-10 max-w-3xl">
          <p className="label-text mb-5 inline-flex items-center gap-3 text-energy" data-reveal>
            <span className="h-2 w-2 rounded-full bg-energy" />
            Semi-premium culture-first sneaker label
          </p>
          <h1 className="font-display text-[clamp(3.2rem,12vw,9rem)] font-black uppercase leading-[0.86] tracking-normal" data-reveal>
            {brand.name}
          </h1>
          <p className="mt-5 font-sans text-xl font-light italic tracking-wide text-black/70 md:text-3xl" data-reveal>
            {brand.tagline}
          </p>
          <p className="body-text mt-6 max-w-xl" data-reveal>
            A semi-premium sneaker brand rooted in modern Indian street culture.
          </p>
          <p className="label-text mt-4 text-concrete" data-reveal>
            From Indian streets to global culture.
          </p>
          <a
            className="mt-8 inline-flex min-h-12 items-center border border-jet px-6 font-display text-xs font-bold uppercase transition hover:border-energy hover:text-energy"
            href="#system"
            data-reveal
          >
            Explore Identity
          </a>
        </div>

        <figure className="relative z-10 mx-auto aspect-[1.8/1] w-full max-w-[92vw] overflow-hidden sm:max-w-[88vw] md:max-w-[760px] lg:max-w-[900px] lg:scale-105 xl:scale-110" data-reveal>
          <Image
            src={assets.heroShoe}
            alt="INDIKICKS white low canvas sneaker floating on Cloud White background"
            fill
            priority
            sizes="(max-width: 768px) 92vw, (max-width: 1024px) 760px, 54vw"
            className="h-auto w-full max-w-full object-contain object-center"
          />
        </figure>
      </div>
    </section>
  );
}
