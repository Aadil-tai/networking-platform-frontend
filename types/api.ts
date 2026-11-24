export type Account = {
  id: string;
  email: string;
  full_name: string;
};

export type AuthTokens = {
  access: string;
  refresh: string;
};

export type AuthResult = AuthTokens & {
  user: Account;
  created?: boolean;
};

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type Role = {
  id?: string;
  title: string;
  organization?: string | null;
  description?: string | null;
  sort_order?: number;
};

export type ProfileVisibility = "members" | "connections" | "private";

export type Profile = {
  id: string;
  user_id?: string;
  full_name: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  organization: string | null;
  what_im_building: string | null;
  what_im_looking_for: string | null;
  how_i_can_help: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  website_url: string | null;
  contact_email: string | null;
  share_contact_email_with_connections: boolean;
  visibility: ProfileVisibility;
  interests: string[];
  skills: string[];
  roles: Role[];
  photo_url: string | null;
  created_at: string;
  updated_at: string;
};

export type ProfileInput = Partial<{
  full_name: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  organization: string | null;
  what_im_building: string | null;
  what_im_looking_for: string | null;
  how_i_can_help: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  website_url: string | null;
  contact_email: string | null;
  share_contact_email_with_connections: boolean;
  visibility: ProfileVisibility;
  interests: string[];
  skills: string[];
  roles: Role[];
}>;

export type EventVerificationStatus = "pending" | "verified" | "rejected";
export type AttendanceStatus = "interested" | "registered" | "attending" | "attended";

export type Event = {
  id: string;
  name: string;
  description: string | null;
  category: string | null;
  venue: string | null;
  city: string | null;
  country: string | null;
  start_at: string;
  end_at: string;
  organizer_name: string | null;
  event_url: string | null;
  verification_status: EventVerificationStatus;
  created_by: string;
  created_at: string;
  updated_at: string;
};

export type EventInput = {
  name: string;
  description?: string;
  category?: string;
  venue?: string;
  city?: string;
  country?: string;
  start_at: string;
  end_at: string;
  organizer_name?: string;
  event_url?: string;
};

export type Attendance = {
  id: string;
  event: string;
  attendance_status: AttendanceStatus;
  verification_status: string;
  joined_at: string;
  updated_at: string;
};

export type Attendee = {
  user_id: string;
  full_name: string;
  photo_url: string | null;
  headline: string | null;
  bio: string | null;
  organization: string | null;
  location: string | null;
  what_im_building: string | null;
  what_im_looking_for: string | null;
  how_i_can_help: string | null;
  interests: string[];
  skills: string[];
  roles: Role[];
  attendance_status: AttendanceStatus;
  verification_status: string;
  joined_at: string;
};

export type ConnectionStatus = "pending" | "accepted" | "rejected";
export type ConnectionDirection = "sent" | "received";

export type Connection = {
  id: string;
  status: ConnectionStatus;
  direction: ConnectionDirection;
  other_user_id: string;
  other_user_name: string;
  contact_email: string | null;
  created_at: string;
  updated_at: string;
  accepted_at: string | null;
};

export type BlockRecord = {
  id: string;
  blocked_user_id: string;
  blocked_user_name: string;
  created_at: string;
};

export type ReportStatus = "submitted" | "reviewing" | "resolved" | "dismissed";

export type UserReport = {
  id: string;
  reported_user_id: string;
  reported_user_name: string;
  reason: string;
  details: string | null;
  status: ReportStatus;
  created_at: string;
  updated_at: string;
};

export type Note = {
  id: string;
  person_id: string;
  person_name: string;
  event_id: string | null;
  event_name: string | null;
  body: string;
  created_at: string;
  updated_at: string;
};

export type NoteInput = {
  person_id: string;
  event_id?: string | null;
  body: string;
};

export type Contact = {
  id: string;
  name: string;
  photo_url: string | null;
  headline: string;
  organization: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  event_id: string | null;
  event_name: string | null;
  event_start_at: string | null;
  how_we_met: string;
  what_we_discussed: string;
  follow_up_notes: string;
  tags: string[];
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
};

export type ContactInput = Partial<{
  name: string;
  photo: File | null;
  remove_photo: boolean;
  headline: string;
  organization: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  event_id: string | null;
  how_we_met: string;
  what_we_discussed: string;
  follow_up_notes: string;
  tags: string[];
  is_favorite: boolean;
}>;

export type ContactOrdering =
  | "name"
  | "-name"
  | "created_at"
  | "-created_at"
  | "updated_at"
  | "-updated_at"
  | "event_start_at"
  | "-event_start_at";

export type ContactFilters = {
  q?: string;
  event_id?: string;
  organization?: string;
  location?: string;
  tag?: string[];
  is_favorite?: boolean;
  ordering?: ContactOrdering;
  page?: number;
  page_size?: number;
};

export type CommunityVisibility = "public" | "private";

export type Community = {
  id: string;
  name: string;
  description: string | null;
  visibility: CommunityVisibility;
  active_member_count: number;
  created_at: string;
  updated_at: string;
};

export type CommunityInput = {
  name: string;
  description?: string;
  visibility?: CommunityVisibility;
};

export type MembershipRole = "owner" | "moderator" | "member";
export type MembershipStatus = "pending" | "active" | "rejected" | "left" | "removed";

export type Membership = {
  id: string;
  user_id: string;
  user_name: string;
  role: MembershipRole;
  status: MembershipStatus;
  joined_at: string;
  updated_at: string;
  community_id?: string;
  community_name?: string;
};

export type CommunityReport = {
  id: string;
  community_id: string;
  community_name: string;
  reason: string;
  details: string | null;
  status: ReportStatus;
  created_at: string;
  updated_at: string;
};

export type VoiceDraft = {
  full_name: string;
  headline: string;
  bio: string;
  location: string;
  organization: string;
  what_im_building: string;
  what_im_looking_for: string;
  how_i_can_help: string;
  interests: string[];
  skills: string[];
  roles: Role[];
};

export type VoiceResult = {
  transcript: string;
  language_code: string;
  saved: false;
  profile_draft: VoiceDraft;
};
