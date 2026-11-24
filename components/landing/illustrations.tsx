import React from "react";

/**
 * Bespoke editorial SVG illustrations tailored for Memento's storytelling.
 * Uses Memento brand palette: #7C3AED (primary), #5B21B6 (dark purple),
 * #A78BFA (light purple), #0F172A (navy), #F8FAFC (background), #64748B (muted), #E2E8F0 (border).
 */

export function HeroStoryScene({ className = "" }: { className?: string }) {
  return (
    <div className={`relative mx-auto w-full max-w-xl select-none ${className}`}>
      {/* Ambient background glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/15 via-primary-light/10 to-transparent blur-2xl" />

      <div className="relative rounded-3xl border border-line/80 bg-surface/95 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        {/* Header indicator */}
        <div className="mb-6 flex items-center justify-between border-b border-line/60 pb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-muted uppercase">
              The Real Event Reality
            </span>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            From chaos to clarity
          </span>
        </div>

        {/* Scene visualization */}
        <div className="grid gap-6 sm:grid-cols-12 sm:items-center">
          {/* Left: Scattered conversation pieces */}
          <div className="sm:col-span-5 space-y-3">
            <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
              During & After The Event
            </div>
            
            {/* Card fragment 1 */}
            <div className="transform -rotate-2 rounded-lg border border-line bg-amber-50/70 p-3 shadow-sm transition-transform hover:rotate-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="text-xs font-medium text-slate-800">Business Card</span>
              </div>
              <p className="mt-1 text-xs font-bold text-slate-900">Aadil Tai</p>
              <p className="text-[11px] text-slate-500">Full Stack Web Developer</p>
            </div>

            {/* Note fragment 2 */}
            <div className="transform rotate-1 rounded-lg border border-line bg-sky-50/70 p-3 shadow-sm transition-transform hover:rotate-0">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                <span className="text-xs font-medium text-slate-800">Napkin / Quick Note</span>
              </div>
              <p className="mt-1 text-xs text-slate-700 italic">
                “Talked onboarding workflows. Promised to send framework deck.”
              </p>
            </div>

            {/* Loose memory fragment 3 */}
            <div className="transform -rotate-1 rounded-lg border border-line bg-purple-50/60 p-2.5 shadow-sm">
              <div className="flex items-center justify-between text-[11px] text-purple-700 font-medium">
                <span>📍 Met after talk</span>
                <span className="text-muted">Thursday?</span>
              </div>
            </div>
          </div>

          {/* Center Connector / Transformation */}
          <div className="sm:col-span-2 flex flex-col items-center justify-center py-2 sm:py-0">
            <div className="hidden sm:flex flex-col items-center gap-1">
              <div className="h-10 w-0.5 bg-gradient-to-b from-transparent via-primary/40 to-primary" />
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white shadow-md shadow-primary/25">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </div>
              <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mt-1">Memento</span>
              <div className="h-10 w-0.5 bg-gradient-to-b from-primary via-primary/40 to-transparent" />
            </div>

            {/* Mobile horizontal arrow */}
            <div className="flex sm:hidden items-center justify-center gap-2 py-1">
              <div className="h-0.5 w-12 bg-primary/30" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Saved into Memento
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
              <div className="h-0.5 w-12 bg-primary/30" />
            </div>
          </div>

          {/* Right: The Memento Contact Record */}
          <div className="sm:col-span-5">
            <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Saved Privately</span>
              <span className="text-[10px] text-muted font-normal">Ready for follow-up</span>
            </div>

            <div className="rounded-xl border border-primary/25 bg-gradient-to-b from-white to-purple-50/30 p-4 shadow-md ring-1 ring-primary/10">
              <div className="flex items-start gap-3 border-b border-line pb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white text-sm shadow-sm">
                  AT
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900 text-sm truncate">Aadil Tai</p>
                    <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      Contact
                    </span>
                  </div>
                  <p className="text-xs text-muted truncate">Full Stack Web Developer</p>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded bg-surface-muted/90 px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-muted block">MET AT</span>
                  <span className="font-medium text-slate-800 text-[11px]">Product Meetup · After keynote</span>
                </div>
                <div className="rounded bg-surface-muted/90 px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-muted block">DISCUSSED</span>
                  <p className="text-slate-700 text-[11px] leading-relaxed">
                    Team onboarding & workflow tools.
                  </p>
                </div>
                <div className="rounded bg-purple-100/60 border border-purple-200/60 px-2.5 py-1.5">
                  <span className="text-[10px] font-semibold text-primary block">NEXT ACTION</span>
                  <p className="font-medium text-purple-900 text-[11px]">
                    Share onboarding framework notes next week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial footnote */}
        <div className="mt-6 border-t border-line/60 pt-3 text-center text-xs text-muted">
          No lost context. No public profile. Just the conversation and what to do next.
        </div>
      </div>
    </div>
  );
}

/**
 * Visual illustration for Scene 1: At the Event
 */
export function AtTheEventScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Two attendees talking energetically at an event">
      {/* Background stage lighting & crowd ambience */}
      <circle cx="140" cy="50" r="80" fill="#7C3AED" fillOpacity="0.06" />
      <circle cx="60" cy="40" r="40" fill="#A78BFA" fillOpacity="0.08" />
      <circle cx="220" cy="40" r="40" fill="#7C3AED" fillOpacity="0.08" />

      {/* Conference banner string / lighting line */}
      <path d="M20 30 Q 140 50 260 30" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="80" cy="38" r="3" fill="#A78BFA" />
      <circle cx="140" cy="45" r="3" fill="#7C3AED" />
      <circle cx="200" cy="38" r="3" fill="#A78BFA" />

      {/* Person 1 (Left) */}
      <g transform="translate(60, 45)">
        {/* Head */}
        <circle cx="35" cy="25" r="16" fill="#5B21B6" />
        {/* Lanyard / Badge */}
        <path d="M27 45 L35 60 L43 45" stroke="#7C3AED" strokeWidth="2" />
        <rect x="29" y="58" width="12" height="15" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="31" y="61" width="8" height="2" rx="1" fill="#7C3AED" />
        {/* Torso */}
        <path d="M12 85 C12 55, 58 55, 58 85 Z" fill="#6D28D9" />
        {/* Conversational arm gesture */}
        <path d="M48 65 Q 65 60 72 70" stroke="#5B21B6" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Person 2 (Right) */}
      <g transform="translate(145, 45)">
        {/* Head */}
        <circle cx="35" cy="25" r="16" fill="#0F172A" />
        {/* Torso */}
        <path d="M12 85 C12 55, 58 55, 58 85 Z" fill="#1E293B" />
        {/* Lanyard / Badge */}
        <path d="M27 45 L35 60 L43 45" stroke="#94A3B8" strokeWidth="2" />
        <rect x="29" y="58" width="12" height="15" rx="2" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="31" y="61" width="8" height="2" rx="1" fill="#0F172A" />
        {/* Coffee cup in hand */}
        <rect x="0" y="66" width="10" height="14" rx="2" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" />
        <path d="M2 63 L8 63" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Speech bubbles / Shared energy */}
      <g transform="translate(105, 20)">
        <rect x="0" y="0" width="70" height="26" rx="13" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.5" filter="drop-shadow(0 2px 4px rgba(124,58,237,0.12))" />
        <text x="35" y="16" textAnchor="middle" fill="#5B21B6" fontSize="10" fontWeight="bold">
          “Let’s connect!”
        </text>
        <polygon points="35,26 31,31 40,26" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1" />
      </g>
    </svg>
  );
}

/**
 * Visual illustration for Scene 2: That Evening (Scattered business cards and mixed notes)
 */
export function ThatEveningScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Desk with multiple scattered business cards and mixed notes">
      {/* Desk surface */}
      <rect x="20" y="30" width="240" height="135" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />

      {/* Faded coffee ring on desk */}
      <circle cx="65" cy="70" r="22" stroke="#D97706" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="6 3" />

      {/* Business card 1 (Tilted left) */}
      <g transform="translate(60, 50) rotate(-14)">
        <rect x="0" y="0" width="80" height="48" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" filter="drop-shadow(0 2px 3px rgba(0,0,0,0.06))" />
        <rect x="8" y="10" width="34" height="4" rx="1" fill="#0F172A" />
        <rect x="8" y="18" width="22" height="3" rx="1" fill="#94A3B8" />
        <rect x="8" y="24" width="40" height="2" rx="1" fill="#E2E8F0" />
        <circle cx="64" cy="24" r="8" fill="#F1F5F9" />
      </g>

      {/* Business card 2 (Overlapping right) */}
      <g transform="translate(130, 45) rotate(8)">
        <rect x="0" y="0" width="82" height="50" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" filter="drop-shadow(0 3px 6px rgba(0,0,0,0.08))" />
        <rect x="10" y="10" width="45" height="5" rx="1" fill="#5B21B6" />
        <rect x="10" y="19" width="30" height="3" rx="1" fill="#7C3AED" />
        <rect x="10" y="26" width="55" height="2" rx="1" fill="#CBD5E1" />
        <rect x="10" y="32" width="42" height="2" rx="1" fill="#E2E8F0" />
      </g>

      {/* Business card 3 (Bottom left) */}
      <g transform="translate(45, 95) rotate(6)">
        <rect x="0" y="0" width="76" height="46" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.06))" />
        <rect x="8" y="8" width="30" height="4" rx="1" fill="#334155" />
        <rect x="8" y="16" width="20" height="3" rx="1" fill="#94A3B8" />
        <rect x="8" y="24" width="35" height="2" rx="1" fill="#E2E8F0" />
      </g>

      {/* Sticky Note with question mark */}
      <g transform="translate(145, 90) rotate(-6)">
        <rect x="0" y="0" width="70" height="60" rx="2" fill="#FEF08A" stroke="#FDE047" strokeWidth="1" filter="drop-shadow(0 3px 5px rgba(0,0,0,0.09))" />
        <path d="M12 16 Q 30 14 45 18" stroke="#CA8A04" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 26 Q 35 24 55 28" stroke="#CA8A04" strokeWidth="1.5" strokeLinecap="round" />
        <text x="35" y="48" textAnchor="middle" fill="#854D0E" fontSize="16" fontWeight="bold">???</text>
      </g>

      {/* Pen on desk */}
      <g transform="translate(225, 60) rotate(25)">
        <rect x="0" y="0" width="6" height="65" rx="3" fill="#0F172A" />
        <polygon points="0,65 6,65 3,74" fill="#94A3B8" />
      </g>
    </svg>
  );
}

/**
 * Visual illustration for Scene 3: A Week Later (Fading memory & confusion)
 */
export function AWeekLaterScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="Person struggling to recall who said what a week after the event">
      {/* Background desk outline */}
      <rect x="20" y="30" width="240" height="135" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />

      {/* Person looking puzzled */}
      <g transform="translate(50, 60)">
        <circle cx="30" cy="25" r="16" fill="#334155" />
        {/* Hand touching chin in confusion */}
        <path d="M22 65 C22 45, 55 45, 55 65 Z" fill="#475569" />
        <path d="M38 34 Q 45 42 42 50" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Faded thought cloud with disconnected memories */}
      <g transform="translate(120, 35)">
        {/* Main cloud boundary */}
        <path
          d="M25 45 C15 45, 5 35, 10 25 C10 12, 30 5, 45 10 C55 2, 80 5, 85 18 C100 18, 108 30, 102 42 C110 55, 95 68, 80 65 C70 72, 40 72, 30 65 C18 68, 12 55, 25 45 Z"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          filter="drop-shadow(0 4px 6px rgba(0,0,0,0.05))"
        />

        {/* Small connector bubbles */}
        <circle cx="12" cy="55" r="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="4" cy="63" r="2.5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />

        {/* Confused fragments inside thought bubble */}
        <text x="35" y="28" fill="#64748B" fontSize="9" fontWeight="600">Which Aadil?</text>
        <text x="30" y="42" fill="#94A3B8" fontSize="8">Northstar or Nova?</text>
        <text x="25" y="55" fill="#DC2626" fontSize="8" fontWeight="bold">What did I promise?</text>
        <text x="75" y="36" fill="#CBD5E1" fontSize="18" fontWeight="bold">?</text>
      </g>

      {/* Forgotten card sitting alone in a drawer/corner */}
      <g transform="translate(180, 115) rotate(-5)">
        <rect x="0" y="0" width="55" height="32" rx="3" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 2" />
        <text x="27" y="18" textAnchor="middle" fill="#94A3B8" fontSize="7">Faded Card</text>
      </g>
    </svg>
  );
}

/**
 * Large turning point diagram:
 * Left: Scattered cards & notes
 * Center: Save to Memento action
 * Right: One clean contact record
 */
export function TurningPointDiagram({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-5xl mx-auto ${className}`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* Left: Scattered inputs (5 cols) */}
        <div className="lg:col-span-4 rounded-2xl border border-red-200/60 bg-gradient-to-br from-red-50/40 via-amber-50/20 to-white p-5 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-red-100">
            <span className="flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Scattered & Unconnected
            </span>
            <span className="text-[11px] text-muted">Without Memento</span>
          </div>

          <div className="mt-4 space-y-3">
            {/* Card fragment */}
            <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-xs transform -rotate-1">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Loose Business Card</div>
              <p className="font-semibold text-slate-800 text-sm">Aadil Tai</p>
              <p className="text-xs text-slate-500">Full Stack Web Developer</p>
            </div>

            {/* Note fragment */}
            <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 shadow-xs transform rotate-1">
              <div className="text-[10px] font-bold text-amber-700 uppercase">Torn Notebook Page</div>
              <p className="text-xs text-amber-950 italic">
                “Met after talk. Discussed onboarding bottlenecks. Promised to email deck.”
              </p>
            </div>

            {/* Fading context */}
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-600 flex items-center justify-between">
              <span>📍 Product Meetup</span>
              <span className="text-red-500 font-medium">⚠️ Follow-up date forgotten</span>
            </div>
          </div>
        </div>

        {/* Center: The Transition (2 cols) */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center py-4 lg:py-0 text-center">
          <div className="hidden lg:block h-8 w-0.5 bg-gradient-to-b from-transparent to-primary/40" />
          <div className="group relative flex flex-col items-center">
            <div className="absolute -inset-3 rounded-full bg-primary/10 blur-md" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 transition-transform group-hover:scale-105">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
            </div>
            <span className="mt-2 text-xs font-bold text-primary tracking-wide">
              Save to Memento
            </span>
            <span className="text-[10px] text-muted">In under 30 seconds</span>
          </div>
          <div className="hidden lg:block h-8 w-0.5 bg-gradient-to-b from-primary/40 to-transparent" />
        </div>

        {/* Right: The Organized Memento Contact (6 cols) */}
        <div className="lg:col-span-6 rounded-2xl border-2 border-primary/30 bg-white p-5 shadow-lg ring-4 ring-primary/5">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-success" />
              <span className="text-xs font-bold text-primary uppercase tracking-wider">
                One Structured Memory
              </span>
            </div>
            <span className="rounded-full bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
              Private Contact
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {/* Person Profile Header */}
            <div className="flex items-center gap-3 bg-surface-muted/60 p-3 rounded-xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-hover font-bold text-white shadow-sm">
                AT
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-slate-900 text-base leading-tight">Aadil Tai</h4>
                <p className="text-xs text-muted">Full Stack Web Developer</p>
                <p className="text-[11px] text-primary font-medium mt-0.5">aadiltaitech@gmail.com</p>
              </div>
            </div>

            {/* Context Fields */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg border border-line bg-surface p-2.5">
                <span className="text-[10px] font-bold text-muted block uppercase">Event Met At</span>
                <span className="font-semibold text-slate-800 text-xs">Product Meetup</span>
              </div>
              <div className="rounded-lg border border-line bg-surface p-2.5">
                <span className="text-[10px] font-bold text-muted block uppercase">How We Met</span>
                <span className="font-medium text-slate-800 text-xs">Introduced after talk</span>
              </div>
            </div>

            {/* Conversation Notes */}
            <div className="rounded-lg border border-line bg-surface p-3">
              <span className="text-[10px] font-bold text-muted block uppercase">What We Discussed</span>
              <p className="mt-1 text-xs text-slate-700 leading-relaxed">
                Discussed product onboarding challenges and team workflows. Wants to see our hiring framework.
              </p>
            </div>

            {/* Follow-up Action */}
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
              <span className="text-[10px] font-bold text-primary block uppercase">Follow-Up Commitment</span>
              <p className="mt-1 text-xs font-medium text-slate-900">
                Share the onboarding notes next week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Step icon helpers for Section 4: Workflow
 */
export function StepIllustration({ step }: { step: 1 | 2 | 3 | 4 }) {
  if (step === 1) {
    // Meet
    return (
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      </div>
    );
  }
  if (step === 2) {
    // Save
    return (
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <line x1="19" y1="8" x2="19" y2="14" />
          <line x1="22" y1="11" x2="16" y2="11" />
        </svg>
      </div>
    );
  }
  if (step === 3) {
    // Remember
    return (
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      </div>
    );
  }
  // 4: Follow up
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    </div>
  );
}
