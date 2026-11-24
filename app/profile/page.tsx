"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSession } from "@/lib/auth/session";
import { GoogleSignInButton, SignInPanel } from "@/components/auth/google-sign-in";
import { LinkedInQrScanner } from "@/components/contacts/linkedin-qr-scanner";
import { Button, ErrorState, FormField, LoadingState, PageHeading, Panel, Pill, inputClass } from "@/components/ui/ui";
import { authApi, profileApi, voiceApi } from "@/lib/api/endpoints";
import { ApiError } from "@/lib/api/client";
import { errorMessage, formatDate, humanize } from "@/lib/format";
import type { Profile, ProfileInput, ProfileVisibility, Role, VoiceDraft } from "@/types/api";

const blankForm = {
  full_name: "",
  headline: "",
  bio: "",
  location: "",
  organization: "",
  what_im_building: "",
  what_im_looking_for: "",
  how_i_can_help: "",
  linkedin_url: "",
  github_url: "",
  website_url: "",
  contact_email: "",
  share_contact_email_with_connections: false,
  visibility: "members" as ProfileVisibility,
  interests: "",
  skills: "",
  roles: "[]",
};

function parseRoles(value: string): Role[] {
  try {
    const parsed: unknown = JSON.parse(value || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is Role => Boolean(item && typeof item === "object"));
  } catch {
    return [];
  }
}

function splitList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

export default function ProfilePage() {
  const { session, ready, signOut, reactivateWithCredential } = useSession();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [exists, setExists] = useState(false);
  const [form, setForm] = useState(blankForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [voice, setVoice] = useState<File | null>(null);
  const [invalidation, setInvalidation] = useState<"deactivate" | "delete" | null>(null);
  const [showReactivate, setShowReactivate] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await profileApi.me();
      setProfile(result);
      setExists(true);
      setForm({
        full_name: result.full_name || "",
        headline: result.headline || "",
        bio: result.bio || "",
        location: result.location || "",
        organization: result.organization || "",
        what_im_building: result.what_im_building || "",
        what_im_looking_for: result.what_im_looking_for || "",
        how_i_can_help: result.how_i_can_help || "",
        linkedin_url: result.linkedin_url || "",
        github_url: result.github_url || "",
        website_url: result.website_url || "",
        contact_email: result.contact_email || "",
        share_contact_email_with_connections: result.share_contact_email_with_connections,
        visibility: result.visibility,
        interests: result.interests.join(", "),
        skills: result.skills.join(", "),
        roles: JSON.stringify(result.roles, null, 2),
      });
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 404) {
        setProfile(null);
        setExists(false);
        setForm((current) => ({ ...current, full_name: session?.user.full_name || "" }));
      } else {
        setError(errorMessage(cause));
      }
    } finally {
      setLoading(false);
    }
  }, [session?.user.full_name]);

  useEffect(() => {
    if (!session) return;
    queueMicrotask(() => void load());
  }, [session, load]);

  function update<K extends keyof typeof blankForm>(key: K, value: (typeof blankForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function buildInput(): ProfileInput {
    return {
      full_name: form.full_name.trim() || session?.user.full_name || "",
      headline: form.headline.trim() || null,
      bio: form.bio.trim() || null,
      location: form.location.trim() || null,
      organization: form.organization.trim() || null,
      what_im_building: form.what_im_building.trim() || null,
      what_im_looking_for: form.what_im_looking_for.trim() || null,
      how_i_can_help: form.how_i_can_help.trim() || null,
      linkedin_url: form.linkedin_url.trim() || null,
      github_url: form.github_url.trim() || null,
      website_url: form.website_url.trim() || null,
      contact_email: form.contact_email.trim() || null,
      share_contact_email_with_connections: form.share_contact_email_with_connections,
      visibility: form.visibility,
      interests: splitList(form.interests),
      skills: splitList(form.skills),
      roles: parseRoles(form.roles),
    };
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const result = await profileApi.save(buildInput(), !exists);
      setProfile(result);
      setExists(true);
      setSuccess(exists ? "Profile updated." : "Profile created.");
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function uploadPhoto() {
    if (!photo) return;
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const result = await profileApi.uploadPhoto(photo);
      setProfile((current) => (current ? { ...current, photo_url: result.photo_url } : current));
      setPhoto(null);
      setSuccess("Profile photo updated.");
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function removePhoto() {
    setSaving(true);
    setError(null);
    try {
      await profileApi.deletePhoto();
      setProfile((current) => (current ? { ...current, photo_url: null } : current));
      setSuccess("Profile photo removed.");
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  function applyVoiceDraft(draft: VoiceDraft) {
    setForm((current) => ({
      ...current,
      full_name: draft.full_name || current.full_name,
      headline: draft.headline || current.headline,
      bio: draft.bio || current.bio,
      location: draft.location || current.location,
      organization: draft.organization || current.organization,
      what_im_building: draft.what_im_building || current.what_im_building,
      what_im_looking_for: draft.what_im_looking_for || current.what_im_looking_for,
      how_i_can_help: draft.how_i_can_help || current.how_i_can_help,
      interests: draft.interests.join(", ") || current.interests,
      skills: draft.skills.join(", ") || current.skills,
      roles: draft.roles.length ? JSON.stringify(draft.roles, null, 2) : current.roles,
    }));
  }

  async function transcribeVoice() {
    if (!voice) return;
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const result = await voiceApi.onboarding(voice);
      applyVoiceDraft(result.profile_draft);
      setVoice(null);
      setSuccess("Voice draft added. Review it below and save your profile.");
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function handleInvalidation(action: "deactivate" | "delete", credential: string) {
    setSaving(true);
    setError(null);
    try {
      if (action === "deactivate") await authApi.deactivate(credential);
      else await authApi.deleteAccount(credential);
      setInvalidation(null);
      await signOut();
    } catch (cause) {
      setError(errorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  if (!ready) return <LoadingState label="Preparing profile" />;

  if (!session) {
    return (
      <div>
        <PageHeading title="Profile" description="Your professional story and networking preferences." />
        <SignInPanel title="Sign in to manage your profile" />
        <Panel title="Reactivate an account">
          {showReactivate ? (
            <div className="space-y-3">
              <p className="text-sm leading-5 text-muted">Confirm with Google to reactivate your account.</p>
              <GoogleSignInButton label="Confirm with Google" onCredential={reactivateWithCredential} />
            </div>
          ) : (
            <Button variant="secondary" className="w-full" onClick={() => setShowReactivate(true)}>
              Reactivate account
            </Button>
          )}
        </Panel>
      </div>
    );
  }

  return (
    <div>
      <PageHeading
        title="Profile"
        description={exists ? `Last updated ${formatDate(profile?.updated_at)}` : "Create your profile to start networking."}
      />

      {error ? <div className="mb-4"><ErrorState message={error} onRetry={() => void load()} /></div> : null}
      {success ? <div className="mb-4 rounded-md border border-success/30 bg-success/10 p-3 text-sm text-success">{success}</div> : null}
      {loading ? <div className="mb-4"><LoadingState /></div> : null}

      <Panel title="Profile photo">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-pill bg-primary/10 text-base font-semibold text-primary">
            {profile?.photo_url ? (
              <span
                role="img"
                aria-label="Profile photo"
                className="h-full w-full"
                style={{
                  backgroundImage: `url("${profile.photo_url}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            ) : (
              form.full_name.charAt(0).toUpperCase() || "?"
            )}
          </span>
          <div className="min-w-0 flex-1">
            <input
              aria-label="Profile photo"
              type="file"
              accept="image/*"
              className="block w-full text-xs text-muted"
              onChange={(event) => setPhoto(event.target.files?.[0] || null)}
            />
            <div className="mt-2 flex gap-2">
              <Button size="sm" disabled={!photo || saving} onClick={() => void uploadPhoto()}>Upload</Button>
              {profile?.photo_url ? (
                <Button size="sm" variant="secondary" disabled={saving} onClick={() => void removePhoto()}>Remove</Button>
              ) : null}
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Voice onboarding" description="Upload a short intro; the draft is filled for review, never saved automatically.">
        <input
          aria-label="Voice introduction"
          type="file"
          accept="audio/*"
          className="block w-full text-xs text-muted"
          onChange={(event) => setVoice(event.target.files?.[0] || null)}
        />
        <Button size="sm" className="mt-3" disabled={!voice || saving} onClick={() => void transcribeVoice()}>
          Create draft
        </Button>
      </Panel>

      <form onSubmit={save} className="space-y-4">
        <Panel title="Basics">
          <div className="space-y-3">
            <FormField label="Full name"><input className={inputClass} required value={form.full_name} onChange={(event) => update("full_name", event.target.value)} /></FormField>
            <FormField label="Headline"><input className={inputClass} placeholder="Founder, product designer, data engineer..." value={form.headline} onChange={(event) => update("headline", event.target.value)} /></FormField>
            <FormField label="Bio"><textarea className={`${inputClass} min-h-24`} value={form.bio} onChange={(event) => update("bio", event.target.value)} /></FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Location"><input className={inputClass} value={form.location} onChange={(event) => update("location", event.target.value)} /></FormField>
              <FormField label="Organization"><input className={inputClass} value={form.organization} onChange={(event) => update("organization", event.target.value)} /></FormField>
            </div>
            <FormField label="Visibility">
              <select className={inputClass} value={form.visibility} onChange={(event) => update("visibility", event.target.value as ProfileVisibility)}>
                {(["members", "connections", "private"] as ProfileVisibility[]).map((value) => (
                  <option key={value} value={value}>{humanize(value)}</option>
                ))}
              </select>
            </FormField>
          </div>
        </Panel>

        <Panel title="How you network">
          <div className="space-y-3">
            <FormField label="What are you building?"><textarea className={`${inputClass} min-h-20`} value={form.what_im_building} onChange={(event) => update("what_im_building", event.target.value)} /></FormField>
            <FormField label="What are you looking for?"><textarea className={`${inputClass} min-h-20`} value={form.what_im_looking_for} onChange={(event) => update("what_im_looking_for", event.target.value)} /></FormField>
            <FormField label="How can you help?"><textarea className={`${inputClass} min-h-20`} value={form.how_i_can_help} onChange={(event) => update("how_i_can_help", event.target.value)} /></FormField>
            <FormField label="Interests" hint="Comma separated"><input className={inputClass} value={form.interests} onChange={(event) => update("interests", event.target.value)} /></FormField>
            <FormField label="Skills" hint="Comma separated"><input className={inputClass} value={form.skills} onChange={(event) => update("skills", event.target.value)} /></FormField>
            <FormField label="Roles" hint='JSON array, e.g. [{"title":"Founder","organization":"Acme"}]'>
              <textarea className={`${inputClass} min-h-24 font-mono text-xs`} value={form.roles} onChange={(event) => update("roles", event.target.value)} />
            </FormField>
          </div>
        </Panel>

        <Panel title="Links and contact">
          <div className="space-y-3">
            <FormField label="LinkedIn">
              <div className="space-y-2">
                <input className={inputClass} type="url" value={form.linkedin_url} onChange={(event) => update("linkedin_url", event.target.value)} />
                <LinkedInQrScanner disabled={saving} onScan={(url) => update("linkedin_url", url)} />
              </div>
            </FormField>
            <FormField label="GitHub"><input className={inputClass} type="url" value={form.github_url} onChange={(event) => update("github_url", event.target.value)} /></FormField>
            <FormField label="Website"><input className={inputClass} type="url" value={form.website_url} onChange={(event) => update("website_url", event.target.value)} /></FormField>
            <FormField label="Contact email"><input className={inputClass} type="email" value={form.contact_email} onChange={(event) => update("contact_email", event.target.value)} /></FormField>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="h-4 w-4 accent-primary"
                checked={form.share_contact_email_with_connections}
                onChange={(event) => update("share_contact_email_with_connections", event.target.checked)}
              />
              Share my contact email with accepted connections
            </label>
          </div>
        </Panel>

        <Button type="submit" className="w-full" disabled={saving}>
          {saving ? "Saving..." : exists ? "Save profile" : "Create profile"}
        </Button>
      </form>

      {profile ? (
        <Panel title="Current visibility">
          <Pill tone={profile.visibility === "private" ? "neutral" : "success"}>
            {humanize(profile.visibility)}
          </Pill>
        </Panel>
      ) : null}

      <Panel title="Session">
        <Button variant="secondary" className="w-full" onClick={() => void signOut()}>
          Sign out
        </Button>
      </Panel>

      <Panel title="Account access" description="These actions require a fresh Google confirmation.">
        {invalidation ? (
          <div className="space-y-3">
            <p className="text-sm leading-5 text-muted">
              {invalidation === "deactivate"
                ? "Confirm with Google to deactivate your account. You can reactivate it later."
                : "Confirm with Google to permanently delete your account."}
            </p>
            <GoogleSignInButton
              label="Confirm with Google"
              onCredential={(credential) => handleInvalidation(invalidation, credential)}
            />
            <Button variant="secondary" className="w-full" onClick={() => setInvalidation(null)}>Cancel</Button>
          </div>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" className="flex-1" onClick={() => setInvalidation("deactivate")}>
              Deactivate
            </Button>
            <Button variant="danger" className="flex-1" onClick={() => setInvalidation("delete")}>
              Delete account
            </Button>
          </div>
        )}
      </Panel>
    </div>
  );
}
