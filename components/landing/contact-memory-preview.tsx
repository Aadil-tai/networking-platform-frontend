import { Reveal } from "@/components/marketing/reveal";

export function ContactMemoryPreview() {
  return (
    <section id="contact-preview" className="relative border-t border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Inside Memento
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              More than a name in your contacts.
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Standard address books give you a phone number without the story. Memento gives you
              the person, the room you met in, what you talked about, and your next step.
            </p>
          </Reveal>
        </div>

        {/* Large Realistic Contact Record Visual */}
        <div className="mt-14 max-w-3xl mx-auto">
          <Reveal delay={150}>
            <div className="rounded-2xl border-2 border-line bg-white shadow-xl ring-1 ring-slate-900/5 overflow-hidden">
              {/* Illustrative disclaimer badge */}
              <div className="flex items-center justify-between border-b border-line bg-surface-muted/80 px-5 py-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  Private Contact Record
                </span>
                <span className="text-[11px] text-muted italic">
                  Illustrative sample content · Private to your account
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {/* Person Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-6">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white text-xl shadow-md">
                      AT
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-ink">Aadil Tai</h3>
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          Favorite
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-700 mt-0.5">
                        Full Stack Web Developer
                      </p>
                      <p className="text-xs text-muted">Remote / London</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-medium text-slate-700">
                      aadiltaitech@gmail.com
                    </span>
                    <span className="rounded-md border border-line bg-surface px-3 py-1.5 font-medium text-primary">
                      linkedin.com/in/aadiltai
                    </span>
                  </div>
                </div>

                {/* Key Context Grid: Where you met & How */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-surface-muted/50 p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      📍 Event Met At
                    </span>
                    <p className="mt-1 text-sm font-bold text-ink">Product Meetup</p>
                    <p className="text-xs text-muted">November 18 · Main Hall</p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface-muted/50 p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                      🤝 How We Met
                    </span>
                    <p className="mt-1 text-sm font-bold text-ink">Introduced after a product talk</p>
                    <p className="text-xs text-muted">Connected through mutual questions on team scale</p>
                  </div>
                </div>

                {/* Conversation Notes */}
                <div className="rounded-xl border border-line bg-surface p-4 shadow-2xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted block">
                    💬 What We Discussed
                  </span>
                  <p className="mt-2 text-sm text-slate-800 leading-relaxed">
                    Product onboarding workflows, reducing first-week drop-off, and cross-functional team
                    alignment. Aadil mentioned their team is redesigning their onboarding checklist next quarter.
                  </p>
                </div>

                {/* Follow-up Notes (Highlighted for Action) */}
                <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary block">
                      📌 Follow-Up Commitment
                    </span>
                    <span className="text-xs font-semibold text-primary">Next Week</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-900 leading-relaxed">
                    Share the onboarding notes and design framework next week via email.
                  </p>
                </div>

                {/* Tags & Topics */}
                <div className="flex items-center gap-2 pt-2">
                  <span className="text-xs font-semibold text-muted">Tags:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["Product Strategy", "Onboarding", "Design Systems", "Hiring"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Key differentiators beneath the card */}
        <div className="mt-10 grid gap-4 sm:grid-cols-4 text-center">
          <div className="p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">The Person</p>
            <p className="text-xs text-muted mt-1">Role, company & communication channels</p>
          </div>
          <div className="p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">The Event</p>
            <p className="text-xs text-muted mt-1">Exact conference & intro circumstances</p>
          </div>
          <div className="p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">The Conversation</p>
            <p className="text-xs text-muted mt-1">Real ideas exchanged in your own words</p>
          </div>
          <div className="p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">The Next Step</p>
            <p className="text-xs text-muted mt-1">Clear commitment to keep the relationship moving</p>
          </div>
        </div>
      </div>
    </section>
  );
}
