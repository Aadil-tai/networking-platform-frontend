# Event Networking Platform

A mobile-first platform for event attendees to discover people, explore events, build professional connections, and manage networking activity.

## Architecture

| Layer | Technology | Deployment |
|---|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS | Vercel (planned) |
| Backend | Django / Django REST Framework | AWS EC2 + Docker |
| Database | PostgreSQL | AWS RDS |
| Photos | Amazon S3, private objects | AWS |
| HTTPS / proxy | Nginx + Let's Encrypt | EC2 |

**Production API:** https://networking-api.aadiltai.com  
**Health check:** https://networking-api.aadiltai.com/api/ready/  
**API docs:** https://networking-api.aadiltai.com/api/docs/ (if enabled)

## Workspace

This workspace contains the Django backend and Next.js frontend. Keep the actual project folders and configurations intact.

- [`backend/README.md`](backend/README.md)
- [`frontend/README.md`](frontend/README.md)
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
- [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md)

## Development rules

1. Treat the Django source code as the source of truth for API behavior.
2. Inspect URLs, views, serializers, models, permissions, and authentication before implementing frontend API calls.
3. Do not invent endpoints, fields, or authentication behavior.
4. Keep frontend and backend environment variables separate.
5. Build mobile-first. Desktop is secondary.
6. Keep API calls in a centralized frontend service layer.
7. Never commit production secrets or environment files.

## Product navigation

Primary mobile navigation: Home, Discover, Events, Network, Profile.

Implement only features supported by the backend. Mark unsupported functionality as pending integration rather than presenting mock data as live.

## Security

- Keep RDS private. Do not allow public access to PostgreSQL.
- Use the EC2 IAM role for S3. Do not store AWS access keys in app environment files.
- Keep the S3 bucket private.
- Use HTTPS in production and exact CORS origins.
- Never commit `.env`, `.env.production`, `.env.local`, private keys, passwords, Django secrets, JWT signing keys, or OAuth client secrets.
- Rotate credentials if they are exposed.

## Deployment status

The backend health endpoint has previously returned HTTP 200 with `{"status":"ok"}` during deployment testing. Verify current service health independently before making changes.
