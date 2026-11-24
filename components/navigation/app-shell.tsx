"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SessionExpiredNotice } from "@/components/auth/google-sign-in";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { useSession } from "@/lib/auth/session";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { session, ready } = useSession();
  const isLanding = pathname === "/" && (!ready || !session);

  if (isLanding) {
    return <div className="min-h-dvh bg-background text-ink">{children}</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
      <header className="sticky top-0 z-20 border-b border-line bg-background/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="flex h-14 items-center">
          <Link href="/" aria-label="Memento home">
            <Image
              src="/Memento%20Purple%20Gradient%20Logo.png"
              alt="Memento"
              width={120}
              height={40}
              priority
            />
          </Link>
        </div>
      </header>
      <main className="pb-safe flex-1 px-4 pt-4">
        <SessionExpiredNotice />
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
