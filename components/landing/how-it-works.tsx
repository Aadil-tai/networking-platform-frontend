import { Reveal } from "@/components/marketing/reveal";
import { StepIllustration } from "@/components/landing/illustrations";

const steps = [
  {
    number: "01",
    stepId: 1 as const,
    title: "Meet",
    heading: "Have a conversation at an event.",
    description:
      "A conference, meetup, coffee chat, or workshop. You talk about what you are working on, ideas, or mutual interests.",
    uiSnippet: (
      <div className="rounded-lg border border-line bg-surface p-3 text-xs shadow-xs">
        <div className="flex items-center gap-2 text-slate-800 font-semibold">
          <span className="flex h-2 w-2 rounded-full bg-success" />
          Live in the room
        </div>
        <p className="mt-1 text-[11px] text-muted leading-relaxed">
          Five minutes of shared focus and mutual interest.
        </p>
      </div>
    ),
  },
  {
    number: "02",
    stepId: 2 as const,
    title: "Save",
    heading: "Add the person’s details to your private contacts.",
    description:
      "Enter their name, company, role, and contact handle. They don’t need a Memento account or app.",
    uiSnippet: (
      <div className="rounded-lg border border-line bg-surface p-3 text-xs shadow-xs">
        <div className="text-[10px] uppercase font-bold text-primary">New Contact Form</div>
        <p className="font-semibold text-slate-800 text-xs mt-0.5">Aadil Tai</p>
        <p className="text-[11px] text-muted">Full Stack Web Developer</p>
      </div>
    ),
  },
  {
    number: "03",
    stepId: 3 as const,
    title: "Remember",
    heading: "Write down what you discussed and how you met.",
    description:
      "Record the event name, topics covered, mutual ideas, and whatever promise you made to send.",
    uiSnippet: (
      <div className="rounded-lg border border-line bg-surface p-3 text-xs shadow-xs">
        <div className="text-[10px] uppercase font-bold text-muted">Conversation Note</div>
        <p className="mt-1 text-[11px] text-slate-700 italic leading-snug">
          “Discussed team onboarding friction. Promised to send framework.”
        </p>
      </div>
    ),
  },
  {
    number: "04",
    stepId: 4 as const,
    title: "Follow up",
    heading: "Return to the details when it’s time to reconnect.",
    description:
      "Search by event or company, review your notes, and reach out with thoughtful, relevant context.",
    uiSnippet: (
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs shadow-xs">
        <div className="text-[10px] uppercase font-bold text-primary">Next Action Ready</div>
        <p className="mt-1 text-[11px] font-medium text-slate-900 leading-snug">
          “Sent onboarding notes as promised. Let’s grab coffee.”
        </p>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-t border-line bg-surface-muted/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Simple & Honest
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              From hello to follow-up, in a few simple steps.
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              No complicated onboarding, public matching, or unwanted notifications. Just the
              natural habit of keeping good memories.
            </p>
          </Reveal>
        </div>

        {/* Connected 4-step workflow */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 100} className="h-full">
              <div className="flex flex-col h-full rounded-2xl border border-line bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                {/* Step Header with illustration */}
                <div className="flex items-center justify-between pb-4 border-b border-line/60">
                  <span className="font-mono text-2xl font-black text-primary/30">
                    {step.number}
                  </span>
                  <StepIllustration step={step.stepId} />
                </div>

                {/* Step content */}
                <div className="mt-4 flex-1">
                  <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary uppercase tracking-wide">
                    {step.title}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-ink leading-snug">
                    {step.heading}
                  </h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Realistic UI Fragment */}
                <div className="mt-6 pt-3 border-t border-line/60">
                  {step.uiSnippet}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
