import Image from "next/image";
import Link from "next/link";

export function LandingNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Memento home" className="flex items-center gap-3 shrink-0">
          <Image
            src="/Memento%20Purple%20Gradient%20Logo.png"
            alt="Memento"
            width={130}
            height={44}
            priority
            className="h-9 w-auto object-contain"
          />
          <span className="hidden sm:inline-block text-xs font-medium text-muted border-l border-line pl-3">
            We Meet. We Remember.
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          <a href="#problem-story" className="transition-colors hover:text-primary">
            Sound familiar?
          </a>
          <a href="#turning-point" className="transition-colors hover:text-primary">
            The turning point
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-primary">
            How it works
          </a>
          <a href="#contact-preview" className="transition-colors hover:text-primary">
            The contact record
          </a>
          <a href="#privacy" className="transition-colors hover:text-primary">
            Privacy
          </a>
        </nav>
        <a
          href="#get-started"
          className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-hover hover:shadow focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          Start remembering
        </a>
      </div>
    </header>
  );
}
