import { cn } from "@/lib/utils";

type BrandCardProps = {
  title: string;
  copy?: string;
  index?: string;
  className?: string;
};

export default function BrandCard({ title, copy, index, className }: BrandCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full min-h-[220px] flex-col justify-between rounded-3xl border border-black/10 bg-white/70 p-6 shadow-sm transition duration-300 lg:min-h-[260px] lg:p-8 lg:hover:-translate-y-1 lg:hover:bg-white",
        className
      )}
      data-stagger-item
    >
      <div>
        {index ? <span className="label-text mb-8 block text-energy">{index}</span> : null}
        <h3 className="font-display text-xl font-black uppercase leading-none md:text-2xl">{title}</h3>
      </div>
      {copy ? <p className="mt-6 text-sm leading-7 text-black/62 md:text-base">{copy}</p> : null}
    </article>
  );
}
