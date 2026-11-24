"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GOOGLE_CLIENT_ID } from "@/lib/api/client";
import { useSession } from "@/lib/auth/session";
import { ErrorState } from "@/components/ui/ui";

const GOOGLE_SCRIPT_ID = "google-identity-services";
const GOOGLE_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

type GoogleCredentialResponse = { credential?: string };

type GoogleAccounts = {
  accounts: {
    id: {
      initialize: (options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        ux_mode?: "popup" | "redirect";
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme?: "outline" | "filled_blue" | "filled_black";
          size?: "small" | "medium" | "large";
          shape?: "rectangular" | "pill" | "circle" | "square";
          text?: "signin_with" | "signup_with" | "continue_with";
          logo_alignment?: "left" | "center";
          width?: number;
        },
      ) => void;
    };
  };
};

function googleWindow() {
  return window as Window & { google?: GoogleAccounts };
}

function loadGoogleScript() {
  return new Promise<void>((resolve, reject) => {
    if (googleWindow().google?.accounts?.id) {
      resolve();
      return;
    }

    const existing = document.getElementById(GOOGLE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Google sign-in could not be loaded.")),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.id = GOOGLE_SCRIPT_ID;
    script.src = GOOGLE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Google sign-in could not be loaded."));
    document.head.appendChild(script);
  });
}

export function GoogleSignInButton({
  label = "Sign in with Google",
  onCredential,
}: {
  label?: string;
  onCredential?: (credential: string) => Promise<void> | void;
}) {
  const { signInWithCredential } = useSession();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const configError = GOOGLE_CLIENT_ID
    ? null
    : "Google sign-in is not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID.";

  const handleCredential = useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response.credential) {
        setError("Google did not return a credential. Please try again.");
        return;
      }
      setBusy(true);
      setError(null);
      try {
        if (onCredential) {
          await onCredential(response.credential);
        } else {
          await signInWithCredential(response.credential);
        }
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Google verification failed.");
      } finally {
        setBusy(false);
      }
    },
    [onCredential, signInWithCredential],
  );

  useEffect(() => {
    let active = true;
    if (!GOOGLE_CLIENT_ID) return;

    void loadGoogleScript()
      .then(() => {
        if (!active || !buttonRef.current) return;
        const accounts = googleWindow().google?.accounts;
        if (!accounts) throw new Error("Google sign-in is unavailable.");
        accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => void handleCredential(response),
          ux_mode: "popup",
        });
        buttonRef.current.innerHTML = "";
        accounts.id.renderButton(buttonRef.current, {
          theme: "outline",
          size: "large",
          shape: "pill",
          text: "signin_with",
          logo_alignment: "left",
          width: Math.max(240, Math.min(320, buttonRef.current.clientWidth || 280)),
        });
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Google sign-in is unavailable.");
        }
      });

    return () => {
      active = false;
    };
  }, [handleCredential]);

  return (
    <div className="w-full">
      {busy ? (
        <div className="flex min-h-11 items-center justify-center rounded-pill bg-primary text-sm font-semibold text-white">
          Signing in...
        </div>
      ) : (
        <div ref={buttonRef} className="flex min-h-11 w-full justify-center" aria-label={label} />
      )}
      {configError || error ? (
        <p className="mt-2 text-center text-xs text-error">{configError || error}</p>
      ) : null}
    </div>
  );
}

export function SignInPanel({
  title = "Sign in to continue",
  description = "Use your Google account to connect with people, events, and communities.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="rounded-lg border border-line bg-surface p-5 text-center shadow-sm">
      <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
        </svg>
      </span>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mx-auto mt-1 max-w-xs text-sm leading-5 text-muted">{description}</p>
      <div className="mt-4">
        <GoogleSignInButton />
      </div>
    </section>
  );
}

export function SessionExpiredNotice() {
  const { expired, dismissExpired } = useSession();
  if (!expired) return null;

  return (
    <div className="mb-4">
      <ErrorState message="Your session expired. Please sign in again." />
      <button
        type="button"
        onClick={dismissExpired}
        className="mt-2 min-h-11 px-3 text-sm text-muted underline"
      >
        Dismiss
      </button>
    </div>
  );
}
