import { brand } from "@/lib/brand";

export default function Manifesto() {
  return (
    <section className="section-pad min-h-svh bg-cloud" id="manifesto">
      <div className="container-page">
        <p className="label-text text-energy" data-reveal>14 / Final Manifesto</p>
        <h2 className="section-title mt-8 max-w-5xl" data-reveal>
          For The Ones Who Own Their Walk.
        </h2>
        <div className="mt-12 border-t border-black/15" data-stagger>
          {brand.manifesto.map((line) => (
            <p className="m-0 border-b border-black/15 py-4 font-display text-[clamp(1.5rem,5vw,4.8rem)] font-black uppercase leading-none" data-stagger-item key={line}>
              {line}
            </p>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <p className="font-display text-3xl font-black uppercase md:text-5xl">{brand.name}</p>
            <p className="mt-2 font-sans text-xl font-light italic">{brand.tagline}</p>
          </div>
          <a className="inline-flex min-h-12 items-center justify-center border border-jet px-6 font-display text-xs font-bold uppercase transition hover:border-energy hover:text-energy" href="#">
            Download Brand Assets
          </a>
        </div>
      </div>
    </section>
  );
}
