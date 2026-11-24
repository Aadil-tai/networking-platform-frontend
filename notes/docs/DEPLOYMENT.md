# Deployment Guide

## Architecture

```text
Mobile browser
    |
    v
Next.js frontend (Vercel)
    |
    | HTTPS
    v
networking-api.aadiltai.com
    |
    v
Nginx + Let's Encrypt (EC2)
    |
    v
Docker / Gunicorn / Django
    |                 |
    v                 v
AWS RDS PostgreSQL   Private S3 bucket
```

## Backend on EC2

From `~/networking-platform`:

```bash
docker compose -f docker-compose.prod.yml config
docker compose -f docker-compose.prod.yml up -d --build
docker ps
docker logs --tail 100 networking-platform-web-1
docker compose -f docker-compose.prod.yml exec web python backend/manage.py migrate
```

## Nginx

Nginx proxies `networking-api.aadiltai.com` to the Django container at `127.0.0.1:8000`.

After configuration changes:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Preserve the existing Certbot certificate paths and HTTPS configuration.

## Verification

```bash
curl -i https://networking-api.aadiltai.com/api/ready/
```

A successful response previously observed was HTTP 200 with:

```json
{"status":"ok"}
```

## Frontend on Vercel

Configure:

```env
NEXT_PUBLIC_API_BASE_URL=https://networking-api.aadiltai.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-web-oauth-client-id.apps.googleusercontent.com
```

Both values are required before build. `NEXT_PUBLIC_GOOGLE_CLIENT_ID` must match backend `GOOGLE_OAUTH_CLIENT_ID`.

After the actual Vercel domain exists, add its exact HTTPS origin to backend `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`.

## Cautions

- Do not alter unrelated DNS records or nameservers.
- Do not expose RDS publicly.
- Do not commit production environment files.
- Do not put AWS credentials in frontend code.
- Back up the database before destructive changes.
- Verify AWS region and resource identifiers before modifying infrastructure.
