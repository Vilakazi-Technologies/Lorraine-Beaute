import { Hero } from "@/components/hero";
import { CampaignFilm } from "@/components/campaign-film";
import { ConcernRow } from "@/components/home-edit";
import { HouseCollage } from "@/components/house-collage";
import { FormulaFloor } from "@/components/formula-floor";
import { LetterSeal } from "@/components/letter-seal";
import { SkinAnalysisBanner } from "@/components/skin-analysis-banner";
import { SHOW_LETTER, SHOW_SI } from "@/lib/preview-flags";
import { Collections } from "@/components/collections";
import { Bestsellers } from "@/components/bestsellers";
import { ReviewsSection } from "@/components/reviews-section";
import { DevicesTeaser } from "@/components/devices-teaser";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ConcernRow />
      <CampaignFilm />
      <FormulaFloor />
      {SHOW_SI ? <SkinAnalysisBanner /> : null}
      <DevicesTeaser />
      <Bestsellers />
      <Collections />
      <HouseCollage />
      <ReviewsSection />
      {SHOW_LETTER ? <LetterSeal /> : null}
    </main>
  );
}
