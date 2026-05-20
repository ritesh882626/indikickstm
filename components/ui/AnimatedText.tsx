type AnimatedTextProps = {
  as?: "h1" | "h2" | "p";
  children: string;
  className?: string;
};

export default function AnimatedText({
  as = "h2",
  children,
  className = "",
}: AnimatedTextProps) {
  const Tag = as;
  return (
    <Tag className={className} data-reveal>
      {children.split("\n").map((line) => (
        <span className="mask-line" key={line}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
