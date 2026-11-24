import { LandingNavbar } from "@/components/landing/navbar";
import { HeroStory } from "@/components/landing/hero-story";
import { ProblemTimeline } from "@/components/landing/problem-timeline";
import { ScatteredToSaved } from "@/components/landing/scattered-to-saved";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ContactMemoryPreview } from "@/components/landing/contact-memory-preview";
import { BeforeAfter } from "@/components/landing/before-after";
import { PrivacySection } from "@/components/landing/privacy-section";
import { FinalCta } from "@/components/landing/final-cta";
import { LandingFooter } from "@/components/landing/footer";

/**
 * Redesigned Memento Landing Page
 * Tells the human storytelling journey:
 * You meet someone -> Great conversation -> Context gets lost ->
 * Memento keeps it together -> Confident follow-up.
 */
export function LandingPage() {
  return (
    <div className="min-h-dvh bg-background text-ink selection:bg-primary/20 selection:text-primary">
      {/* Sticky header navigation */}
      <LandingNavbar />

      <main>
        {/* Section 1: Strong opening scene (The event reality) */}
        <HeroStory />

        {/* Section 2: Relatable problem timeline (At event -> Evening -> Week later) */}
        <ProblemTimeline />

        {/* Section 3: The turning point (Scattered details -> One organized memory) */}
        <ScatteredToSaved />

        {/* Section 4: Product workflow (Meet -> Save -> Remember -> Follow up) */}
        <HowItWorks />

        {/* Section 5: The contact record preview (Real context, Aadil Tai) */}
        <ContactMemoryPreview />

        {/* Section 6: Before & After comparison */}
        <BeforeAfter />

        {/* Section 7: Privacy & personal control */}
        <PrivacySection />

        {/* Section 8: Final Call to Action with Google sign-in */}
        <FinalCta />
      </main>

      {/* Footer */}
      <LandingFooter />
    </div>
  );
}
