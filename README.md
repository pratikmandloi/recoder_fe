# Meeting Recorder Platform

Production-minded MVP monorepo for a browser-based Meeting Auto Join and Recording Management Platform.

## Stack

- Next.js admin app
- Express + TypeScript API
- MongoDB + Mongoose
- Redis + BullMQ
- Recorder worker using Playwright + FFmpeg abstraction
- S3-compatible storage abstraction
- Docker Compose for local development

## Apps

- `apps/admin-web` – admin UI
- `apps/api-server` – REST API and storage services
- `apps/scheduler` – scans upcoming jobs and enqueues them
- `apps/recorder-worker` – consumes jobs and runs platform adapters

## Packages

- `packages/shared-types` – enums, DTO schemas, domain interfaces
- `packages/shared-utils` – helpers, formatters, ids
- `packages/config` – environment loaders and shared constants

## MVP notes

This repo ships a complete scaffold and one working vertical slice:
- create meeting
- create job
- scheduler enqueues due jobs
- worker consumes jobs
- worker runs Zoom happy-path adapter first
- mock recording artifact is created by default
- artifact uploads to S3-compatible storage
- admin UI shows meetings, jobs, logs, and recordings

Google Meet, Teams, and Webex adapters are scaffolded and wired behind the same adapter interface, but real selectors and platform-specific validations still need live testing and calibration.

## Local setup

1. Copy `.env.example` to `.env` and adjust values as needed.
2. Run `npm install`
3. Run `docker compose up -d mongo redis minio`
4. Run `npm run seed`
5. Run `npm run dev`

Admin UI: http://localhost:3000  
API: http://localhost:4000  
MinIO console: http://localhost:9001

Default login uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from env.

## Base MVP assumptions

- One meeting job = one isolated worker session
- Base deployment assumption = 2 parallel recordings
- Cloud/server deployment is primary
- Native laptop deployment is out of current MVP scope
- Browser-based flows only
- No CAPTCHA bypass or unsupported webinar/app-only flows

## Suggested next steps

1. Replace mock recording mode with real FFmpeg capture
2. Validate live selectors for each supported platform
3. Harden auth, RBAC, and audit logs
4. Add storage lifecycle jobs and retention controls
5. Scale workers horizontally based on queue depth
