# Backend

Django backend for the Event Networking Platform.

## Production endpoints

- API base: https://networking-api.aadiltai.com
- Health: https://networking-api.aadiltai.com/api/ready/
- API documentation: https://networking-api.aadiltai.com/api/docs/ (if enabled)

## Stack

Python, Django, Django REST Framework, PostgreSQL on AWS RDS, Docker Compose, Gunicorn, Nginx, and Amazon S3.

## Local development

Use the Python version and dependencies specified by the repository's Dockerfile and `requirements.txt`. Locate `manage.py` and run commands from the appropriate directory.

Typical virtual environment setup:

**Windows PowerShell**
```powershell
python -m venv .venv
.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt
```

**macOS / Linux**
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Configure local variables using the repository's `.env.example`. Then run the migrations and development server using the actual project layout:

```bash
python manage.py migrate
python manage.py runserver
```

## Production commands

Run from the repository root on EC2:

```bash
docker compose -f docker-compose.prod.yml config
docker compose -f docker-compose.prod.yml up -d --build
docker ps
docker logs --tail 100 networking-platform-web-1
docker compose -f docker-compose.prod.yml exec web python backend/manage.py migrate
```

The production environment file `.env.production` belongs on the EC2 host and must never be committed.

## Production configuration

Use the actual `backend/config/settings.py` and `.env.example` as the authority for required variable names and validation. Configuration categories include:

- Django environment and security settings
- API allowed hostname
- HTTPS CSRF trusted origins
- Exact frontend CORS origin
- Google OAuth client ID
- Separate Django and JWT signing secrets
- RDS connection and SSL verification
- AWS region and S3 bucket name

Do not assume this README lists every variable.

## Database

Production uses PostgreSQL on AWS RDS. The deployed configuration uses TLS verification (`verify-full`) and the AWS RDS CA bundle at `/etc/ssl/certs/aws-rds-global-bundle.pem` inside the container.

Do not expose port 5432 to the public internet. Restrict access using security groups.

## S3

The application is intended to use the EC2 instance IAM role for S3 access. Do not add long-lived AWS access keys to `.env.production`. Keep the bucket private and follow the application's presigned URL implementation.

## API contract

Before documenting or consuming an endpoint, inspect Django URL routes, views/viewsets, serializers, models, permission classes, authentication logic, tests, and generated schema. Document paths and payloads only after verifying them.

## Troubleshooting

```bash
docker ps
docker logs --tail 100 networking-platform-web-1
curl -i https://networking-api.aadiltai.com/api/ready/
sudo nginx -t
sudo systemctl reload nginx
```

A successful health response previously observed was HTTP 200 with `{"status":"ok"}`.
