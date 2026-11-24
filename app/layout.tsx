import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/lib/auth/session";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { SessionExpiredNotice } from "@/components/auth/google-sign-in";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Event Networking Platform",
  description: "Discover people, explore events, and build professional connections.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col overflow-x-hidden bg-background text-ink">
        <SessionProvider>
          <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col">
            <header className="sticky top-0 z-20 border-b border-line bg-background/95 px-4 pt-[env(safe-area-inset-top)] backdrop-blur">
              <div className="flex h-14 items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-sm font-bold text-white">
                    EN
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold">Event Networking</p>
                    <p className="text-xs text-muted">Meet people that matter</p>
                  </div>
                </div>
              </div>
            </header>
            <main className="pb-safe flex-1 px-4 pt-4">
              <SessionExpiredNotice />
              {children}
            </main>
          </div>
          <BottomNav />
        </SessionProvider>
      </body>
    </html>
  );
}
