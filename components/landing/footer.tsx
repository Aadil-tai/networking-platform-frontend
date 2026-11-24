import Image from "next/image";
import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="border-t border-line bg-surface py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-line">
          <div>
            <Link href="/" aria-label="Memento home" className="inline-block">
              <Image
                src="/Memento%20Purple%20Gradient%20Logo.png"
                alt="Memento"
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="mt-2 text-xs font-semibold text-primary uppercase tracking-wider">
              We Meet. We Remember.
            </p>
            <p className="mt-1 text-xs text-muted max-w-xs">
              A private event networking and relationship-management tool.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted">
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
              Contact record
            </a>
            <a href="#privacy" className="transition-colors hover:text-primary">
              Privacy
            </a>
            <a href="#get-started" className="transition-colors hover:text-primary">
              Sign in
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} Memento. Keep the conversations that matter.</p>
          <p className="text-slate-400">
            Contacts saved remain private to each user account.
          </p>
        </div>
      </div>
    </footer>
  );
}
