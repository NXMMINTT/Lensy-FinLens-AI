import { CommunityEntry } from "@/components/finlens/community/CommunityEntry";
import { FeatureBento } from "@/components/finlens/home/FeatureBento";
import { FeeSlider } from "@/components/finlens/home/FeeSlider";
import { LineDemo } from "@/components/finlens/home/LineDemo";
import { TodaySection } from "@/components/finlens/home/TodaySection";
import { TypingChat } from "@/components/finlens/home/TypingChat";
import { LandingHeader } from "@/components/finlens/LandingHeader";
import {
  AboutSection,
  FaqAccordion,
  Hero,
  HowItWorks,
  LandingFooter,
  MeaningSection,
  PricingTable,
  StartCta,
} from "@/components/finlens/LandingSections";

// FinLens AI landing page: the "magnifier over the fund documents" concept.
// Every page shows the "not investment advice" line (footer and sections) and sample data is labelled.

export default function HomePage() {
  return (
    <div className="theme-dark overflow-x-clip text-ink">
      <LandingHeader overlay />
      <main>
        <Hero />
        <AboutSection />
        <TodaySection />
        <FeatureBento />
        <TypingChat bot="รู้ไหมคะว่ากองที่ถืออยู่ เสียค่าใช้จ่ายกี่ชั้น?" user="ไม่รู้เลย ช่วยส่องให้หน่อย" />
        <LineDemo />
        <TypingChat bot="ค่าธรรมเนียมต่างกันแค่ 1% ดูน้อยใช่ไหมคะ?" user="ก็น้อยนะ… หรือไม่?" />
        <FeeSlider />
        <HowItWorks />
        <PricingTable />
        <FaqAccordion />
        {/* brief V3 §3: an invitation to the investors' community, leading to the hub */}
        <section aria-label="ชุมชนนักลงทุน" className="px-5 pt-6 md:px-6">
          <div className="mx-auto max-w-[1100px]">
            <CommunityEntry title="ลงทุนไม่จำเป็นต้องเรียนรู้คนเดียว" text="เข้าร่วมชุมชนนักลงทุน FinLens บน LINE OpenChat แยกห้องตามความสนใจ หุ้น กองทุน และ Indicator" />
          </div>
        </section>
        <MeaningSection />
        <StartCta />
      </main>
      <LandingFooter />
    </div>
  );
}
