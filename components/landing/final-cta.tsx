import { Reveal } from "@/components/marketing/reveal";
import { SignInPanel } from "@/components/auth/google-sign-in";

export function FinalCta() {
  return (
    <section id="get-started" className="relative overflow-hidden border-t border-line bg-gradient-to-b from-purple-50/60 to-background py-16 sm:py-24">
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Product Value Narrative */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                Ready For Your Next Event
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Make your next event easier to remember.
              </h2>
              <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
                Meet people. Save the context. Follow up when it matters. Start building a personal
                contact collection that actually helps your career.
              </p>

              <div className="mt-8 space-y-3 text-sm text-slate-700">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success font-bold text-xs">
                    ✓
                  </span>
                  <span>Instant Google sign-in with your existing account</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success font-bold text-xs">
                    ✓
                  </span>
                  <span>No public profile broadcasted or attendee lists spammed</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15 text-success font-bold text-xs">
                    ✓
                  </span>
                  <span>Free to use for personal event networking</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Embedded Google Sign In */}
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-line bg-white p-6 shadow-xl ring-1 ring-slate-900/5 sm:p-8">
                <SignInPanel
                  title="Sign in to Memento"
                  description="Use your Google account to access your private event contacts and notes."
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
