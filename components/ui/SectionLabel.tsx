type SectionLabelProps = {
  number: string;
  label: string;
};

export default function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="label-text flex items-center gap-3 text-energy" data-reveal>
      <span className="h-2 w-2 rounded-full bg-energy" aria-hidden="true" />
      <span>{number}</span>
      <span>{label}</span>
    </div>
  );
}
