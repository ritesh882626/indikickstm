import { brand } from "@/lib/brand";

export default function Footer() {
  return (
    <footer className="bg-jet py-10 text-white">
      <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-2xl font-black uppercase">{brand.name}</p>
          <p className="mt-2 font-sans font-light italic text-white/72">{brand.tagline}</p>
          <p className="label-text mt-6 text-white/50">India — Est. 2026</p>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm text-white/72">
          {brand.links.map((link) => (
            <a className="transition hover:text-white" href="#" key={link}>{link}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
