import { ReactNode } from "react";

type SwipeCardsProps = {
  children: ReactNode;
  className?: string;
};

export default function SwipeCards({ children, className = "" }: SwipeCardsProps) {
  return (
    <div
      className={`snap-scroll -mx-5 flex snap-x items-stretch gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:snap-none md:overflow-visible md:px-0 ${className}`}
    >
      {children}
    </div>
  );
}
