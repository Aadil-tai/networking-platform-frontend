import { Reveal } from "@/components/marketing/reveal";
import { TurningPointDiagram } from "@/components/landing/illustrations";

export function ScatteredToSaved() {
  return (
    <section id="turning-point" className="relative bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              The Turning Point
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              What if every conversation had a place to live?
            </h2>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
              Save the person, where you met, what you talked about, and what you want to do next.
              Memento keeps those details together, privately, so you can return to them when it
              matters.
            </p>
          </Reveal>
        </div>

        {/* Infographic comparing scattered vs organized */}
        <div className="mt-12 sm:mt-16">
          <Reveal delay={150}>
            <TurningPointDiagram />
          </Reveal>
        </div>

        {/* 3 Key Takeaway Callouts */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <Reveal delay={100}>
            <div className="rounded-xl border border-line bg-surface p-4 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                1. Context Stays Intact
              </span>
              <p className="mt-1 text-xs text-muted">
                Never ask yourself “where did I meet this person?” or “what was that project they mentioned?”
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="rounded-xl border border-line bg-surface p-4 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                2. No App For The Other Person
              </span>
              <p className="mt-1 text-xs text-muted">
                Save anyone you talk to. They don’t need an account, an invite, or a profile.
              </p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="rounded-xl border border-line bg-surface p-4 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                3. Built For Follow-Through
              </span>
              <p className="mt-1 text-xs text-muted">
                Write down your commitment on the spot. Follow up with clarity and confidence.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
