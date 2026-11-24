import { HeroStoryScene } from "@/components/landing/illustrations";
import { Reveal } from "@/components/marketing/reveal";

export function HeroStory() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-purple-50/50 via-background to-background pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle decorative background gradients */}
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-32 h-80 w-80 rounded-full bg-primary-light/10 blur-3xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl sm:leading-[1.12]">
              You remember the conversation.{" "}
              <span className="text-primary block mt-1">But can you remember the person?</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 text-base leading-7 text-muted sm:text-lg sm:leading-8 max-w-2xl mx-auto">
              A great conversation can happen in five minutes. Remembering the person, what you
              discussed, and what to do next should be just as easy.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#get-started"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                Start remembering
              </a>
              <a
                href="#problem-story"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-surface px-6 text-sm font-semibold text-ink shadow-xs transition-all hover:border-primary/40 hover:bg-surface-muted focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                See how it works
              </a>
            </div>
          </Reveal>

          {/* Quick value badges */}
          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                People you add don’t need an account
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                100% private to your eyes only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Zero public attendee directories
              </span>
            </div>
          </Reveal>
        </div>

        {/* Hero editorial scene */}
        <div className="mt-12 sm:mt-16">
          <Reveal delay={250}>
            <HeroStoryScene />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
