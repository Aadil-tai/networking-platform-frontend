# Frontend

Mobile-first Next.js frontend for the Event Networking Platform.

## API configuration

Create `.env.local` in the frontend project root:

```env
NEXT_PUBLIC_API_BASE_URL=https://networking-api.aadiltai.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-web-oauth-client-id.apps.googleusercontent.com
```

Both values are required before `npm run build`. `NEXT_PUBLIC_GOOGLE_CLIENT_ID` must match the backend `GOOGLE_OAUTH_CLIENT_ID`.

The API health endpoint is https://networking-api.aadiltai.com/api/ready/.

Never put database passwords, Django secrets, JWT signing keys, AWS credentials, or OAuth client secrets in `NEXT_PUBLIC_*` variables. These values are exposed to browser JavaScript.

## Stack

Expected stack: Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide React if already installed. Inspect the existing `package.json` before changing dependencies. Do not recreate the Next.js project.

## Local development

Run commands from the actual frontend project directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use the scripts in the existing `package.json` as the authority.

Build check:

```bash
npm run build
```

## Backend-first integration

The Django backend is the source of truth. Since backend and frontend are in the same VS Code workspace, inspect the backend source directly before implementing integrations.

1. Inspect URL routes, views, serializers, models, permissions, and authentication.
2. Confirm HTTP methods, payloads, response shapes, pagination, and error formats.
3. Build TypeScript types from verified API contracts.
4. Centralize requests in an API service layer.
5. Implement loading, empty, error, and expired-session states.
6. Do not invent endpoints or fields.
7. Mark unsupported features as pending backend integration.

Follow the backend's actual Google ID-token verification flow. Never embed a Google client secret or backend signing secret in frontend code.

## Suggested structure

Adapt to the existing project instead of forcing a rewrite:

```text
src/
├── app/
├── components/
│   ├── ui/
│   ├── navigation/
│   ├── events/
│   └── people/
├── lib/
│   ├── api/
│   ├── auth/
│   └── utils/
└── types/
```

## Mobile-first requirements

Prioritize 320, 360, 375, 390, and 430px viewports.

- No horizontal overflow.
- Touch targets generally at least 44px.
- Bottom navigation with safe-area support.
- Readable forms and cards.
- Fixed navigation must not cover page content.
- Desktop is a responsive enhancement, not the primary layout.

## Design tokens

Suggested initial palette:

| Token | Value |
|---|---|
| Primary | `#7C3AED` |
| Primary hover | `#6D28D9` |
| Primary light | `#A78BFA` |
| Main text | `#0F172A` |
| Background | `#F8FAFC` |
| Surface | `#FFFFFF` |
| Secondary surface | `#F1F5F9` |
| Border | `#E2E8F0` |
| Secondary text | `#64748B` |
| Muted text | `#94A3B8` |
| Success | `#16A34A` |
| Error | `#DC2626` |
| Warning | `#F59E0B` |

Suggested radii: 6px, 10px, 14px, 18px, 24px, and 9999px for pills. Centralize tokens in CSS variables and Tailwind configuration.

## Vercel deployment

1. Import the existing frontend repository into Vercel.
2. Set the frontend root directory if using a monorepo.
3. Configure `NEXT_PUBLIC_API_BASE_URL`.
4. Deploy and note the actual Vercel origin.
5. Add that exact HTTPS origin to backend `CORS_ALLOWED_ORIGINS`.
6. Test production authentication and API requests.
