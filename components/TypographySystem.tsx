import SectionLabel from "@/components/ui/SectionLabel";

const specimens = [
  ["Display", "Montserrat 900", "OWN YOUR WALK"],
  ["Section Heading", "Montserrat 800", "Premium Without Pretence"],
  ["Body", "Inter 400", "Readable, calm, and modern across every touchpoint."],
  ["Label", "Montserrat uppercase", "CULTURE-FIRST LABEL"],
  ["Tagline", "Inter Light Italic", "Own Your Walk."],
];

export default function TypographySystem() {
  return (
    <section className="section-pad bg-cloud" id="typography">
      <div className="container-page">
        <SectionLabel number="08" label="Typography System" />
        <h2 className="section-title mt-8 max-w-4xl" data-reveal>
          Type That Moves Quietly.
        </h2>
        <p className="body-text mt-6 max-w-3xl" data-reveal>
          Montserrat gives the brand confidence, structure, and streetwear sharpness. Inter keeps the system readable, calm, and modern.
        </p>
        <div className="mt-12 border-t border-black/15" data-stagger>
          {specimens.map(([label, font, sample]) => (
            <article className="grid gap-4 border-b border-black/15 py-6 md:grid-cols-[180px_220px_1fr] md:items-baseline" data-stagger-item key={label}>
              <p className="label-text m-0 text-energy">{label}</p>
              <p className="m-0 text-sm text-black/58">{font}</p>
              <p className="m-0 font-display text-[clamp(1.8rem,5vw,5rem)] font-black uppercase leading-none">{sample}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
