import { Reveal } from "@/components/marketing/reveal";

export function BeforeAfter() {
  return (
    <section className="relative border-t border-line bg-surface-muted/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              The Real Difference
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Don’t let a good conversation become a forgotten contact.
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              Keep the details that help you remember people and continue the conversations that
              matter.
            </p>
          </Reveal>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {/* Before Memento */}
          <Reveal delay={100} className="h-full">
            <div className="flex flex-col h-full rounded-2xl border border-red-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 pb-4 border-b border-red-100">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-600 font-bold text-xs">
                  ✕
                </span>
                <h3 className="text-lg font-bold text-slate-900">Before Memento</h3>
              </div>

              <ul className="mt-6 space-y-5 text-sm text-slate-700 flex-1">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-xs">
                    •
                  </span>
                  <div>
                    <strong className="block text-slate-900">A pile of business cards</strong>
                    <span className="text-xs text-muted">
                      Stashed in bags or drawers, never opened again.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-xs">
                    •
                  </span>
                  <div>
                    <strong className="block text-slate-900">A phone full of contacts with no context</strong>
                    <span className="text-xs text-muted">
                      Names and numbers without a clue where you met or why they matter.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-xs">
                    •
                  </span>
                  <div>
                    <strong className="block text-slate-900">A vague memory of a useful conversation</strong>
                    <span className="text-xs text-muted">
                      You remember an insight, but the person who shared it is lost.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-xs">
                    •
                  </span>
                  <div>
                    <strong className="block text-slate-900">A follow-up you forgot to send</strong>
                    <span className="text-xs text-muted">
                      By the time you remember, too much time has passed to reach out.
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-lg bg-red-50/70 p-3 text-xs text-red-800 font-medium">
                Result: Time and energy spent at events with little to show for it.
              </div>
            </div>
          </Reveal>

          {/* With Memento */}
          <Reveal delay={200} className="h-full">
            <div className="flex flex-col h-full rounded-2xl border-2 border-primary/40 bg-white p-6 sm:p-8 shadow-md ring-1 ring-primary/10">
              <div className="flex items-center gap-2 pb-4 border-b border-primary/20">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white font-bold text-xs">
                  ✓
                </span>
                <h3 className="text-lg font-bold text-slate-900">With Memento</h3>
              </div>

              <ul className="mt-6 space-y-5 text-sm text-slate-700 flex-1">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <strong className="block text-slate-900">The person is saved</strong>
                    <span className="text-xs text-muted">
                      Cleanly cataloged in your private address book without needing them to download anything.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <strong className="block text-slate-900">The event is recorded</strong>
                    <span className="text-xs text-muted">
                      Filter and search by the exact conference, meetup, or city where you met.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <strong className="block text-slate-900">The conversation is remembered</strong>
                    <span className="text-xs text-muted">
                      Private conversation notes capture details while they are fresh.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold">
                    ✓
                  </span>
                  <div>
                    <strong className="block text-slate-900">The next step is written down</strong>
                    <span className="text-xs text-muted">
                      Follow up with personalized context that turns a brief chat into an ongoing relationship.
                    </span>
                  </div>
                </li>
              </ul>

              <div className="mt-6 rounded-lg bg-primary/10 p-3 text-xs text-primary font-bold">
                Result: Every event builds a lasting, actionable network that belongs to you.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
