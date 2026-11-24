import { Reveal } from "@/components/marketing/reveal";
import {
  AtTheEventScene,
  ThatEveningScene,
  AWeekLaterScene,
} from "@/components/landing/illustrations";

const timelineScenes = [
  {
    step: "01",
    phase: "At the event",
    title: "You meet someone interesting.",
    caption:
      "A great conversation. A quick exchange of details. “Let's stay in touch.” You leave energized.",
    illustration: <AtTheEventScene className="w-full max-w-[260px] mx-auto h-auto py-2" />,
    badgeColor: "bg-purple-100 text-primary border-purple-200",
  },
  {
    step: "02",
    phase: "That evening",
    title: "You have their card. And ten others.",
    caption:
      "You know you met someone useful, but the details are already getting mixed up in your pocket.",
    illustration: <ThatEveningScene className="w-full max-w-[260px] mx-auto h-auto py-2" />,
    badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    step: "03",
    phase: "A week later",
    title: "You remember the idea, not the person.",
    caption:
      "Who were they? What did they do? What did you promise to send? The opportunity quietly fades.",
    illustration: <AWeekLaterScene className="w-full max-w-[260px] mx-auto h-auto py-2" />,
    badgeColor: "bg-red-100 text-red-700 border-red-200",
  },
];

export function ProblemTimeline() {
  return (
    <section id="problem-story" className="relative border-y border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Sound familiar?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              How great connections get lost in the noise.
            </h2>
            <p className="mt-4 text-base text-muted leading-relaxed">
              It happens to everyone who attends meetups, conferences, and workshops. The problem
              isn’t meeting people. It’s holding onto the context afterward.
            </p>
          </Reveal>
        </div>

        {/* Desktop Connected Horizontal Timeline */}
        <div className="relative mt-16 hidden md:block">
          {/* Continuous connection line behind the steps */}
          <div className="absolute top-28 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary via-amber-400 to-red-400 z-0" />

          <div className="relative z-10 grid grid-cols-3 gap-8">
            {timelineScenes.map((scene, index) => (
              <Reveal key={scene.phase} delay={index * 120} className="h-full">
                <div className="flex flex-col h-full rounded-2xl border border-line bg-background/60 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:bg-surface hover:shadow-md">
                  {/* Step indicator header */}
                  <div className="flex items-center justify-between pb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-semibold ${scene.badgeColor}`}
                    >
                      <span className="font-mono text-[11px]">{scene.step}</span>
                      <span>·</span>
                      <span>{scene.phase}</span>
                    </span>
                  </div>

                  {/* Scene Illustration */}
                  <div className="my-3 flex items-center justify-center min-h-[160px] bg-white rounded-xl border border-line/60 p-2">
                    {scene.illustration}
                  </div>

                  {/* Narrative copy */}
                  <div className="mt-2 flex-1">
                    <h3 className="text-lg font-bold text-ink leading-snug">{scene.title}</h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{scene.caption}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-12 md:hidden">
          {/* Vertical connecting line */}
          <div className="absolute top-4 bottom-4 left-4 w-0.5 bg-gradient-to-b from-primary via-amber-400 to-red-400" />

          <div className="space-y-8 pl-10">
            {timelineScenes.map((scene, index) => (
              <Reveal key={scene.phase} delay={index * 80}>
                <div className="relative rounded-2xl border border-line bg-surface p-5 shadow-xs">
                  {/* Step circle on the vertical line */}
                  <div className="absolute -left-10 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white shadow">
                    {scene.step}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${scene.badgeColor}`}
                  >
                    {scene.phase}
                  </span>

                  <div className="my-3 rounded-lg border border-line/60 bg-white p-2">
                    {scene.illustration}
                  </div>

                  <h3 className="text-base font-bold text-ink leading-snug">{scene.title}</h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">{scene.caption}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
