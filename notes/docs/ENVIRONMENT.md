# Environment Variables

The actual backend source (`backend/config/settings.py`) and `.env.example` are authoritative. This document is a guide, not a complete schema.

## Backend categories

- Django mode: `DJANGO_ENV`, `DEBUG`
- Django security: `SECRET_KEY`, `ALLOWED_HOSTS`, HTTPS settings
- JWT: `JWT_SIGNING_KEY`
- Browser security: `CSRF_TRUSTED_ORIGINS`, `CORS_ALLOWED_ORIGINS`
- Google sign-in: `GOOGLE_OAUTH_CLIENT_ID`
- Database: `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`
- Database TLS: `DB_SSLMODE`, `DB_SSLROOTCERT`
- S3: `AWS_REGION`, `AWS_STORAGE_BUCKET_NAME`
- Optional integration: `SARVAM_API_KEY` if the feature is used

Production `.env.production` belongs on EC2 only. Do not commit it.

## Frontend

Create `.env.local` in the frontend project root:

```env
NEXT_PUBLIC_API_BASE_URL=https://networking-api.aadiltai.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-web-oauth-client-id.apps.googleusercontent.com
```

Both values are required before build. `NEXT_PUBLIC_GOOGLE_CLIENT_ID` must match the backend `GOOGLE_OAUTH_CLIENT_ID`.

Only expose values through `NEXT_PUBLIC_*` if they are safe for every browser user to see.

## Never commit

- `.env`
- `.env.production`
- `.env.local`
- Private keys
- Database passwords
- Django secret key
- JWT signing key
- AWS access keys
- OAuth client secrets

Rotate credentials if exposed.
