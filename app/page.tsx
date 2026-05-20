import Audience from "@/components/Audience";
import BrandPositioning from "@/components/BrandPositioning";
import BrandStory from "@/components/BrandStory";
import BrandVoice from "@/components/BrandVoice";
import ColorSystem from "@/components/ColorSystem";
import Craftsmanship from "@/components/Craftsmanship";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LogoSystem from "@/components/LogoSystem";
import Manifesto from "@/components/Manifesto";
import Navigation from "@/components/Navigation";
import Packaging from "@/components/Packaging";
import PosterBreak from "@/components/PosterBreak";
import Represents from "@/components/Represents";
import StreetsRemember from "@/components/StreetsRemember";
import TypographySystem from "@/components/TypographySystem";
import VisualLanguage from "@/components/VisualLanguage";
import { MotionRuntime } from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <>
      <MotionRuntime />
      <Navigation />
      <main className="overflow-x-hidden">
        <Hero />
        <BrandPositioning />
        <BrandStory />
        <PosterBreak />
        <Represents />
        <LogoSystem />
        <ColorSystem />
        <StreetsRemember />
        <TypographySystem />
        <VisualLanguage />
        <Craftsmanship />
        <Packaging />
        <Audience />
        <BrandVoice />
        <Manifesto />
      </main>
      <Footer />
    </>
  );
}
