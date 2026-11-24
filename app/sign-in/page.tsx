import { SignInPanel } from "@/components/auth/google-sign-in";

export default function SignInPage() {
  return (
    <div className="px-4 py-10 sm:px-6">
      <SignInPanel
        title="Sign in to Memento"
        description="Use your Google account to continue to your private event network."
      />
    </div>
  );
}
