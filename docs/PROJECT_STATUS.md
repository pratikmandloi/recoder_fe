# Project Status

## Implemented
- Monorepo structure
- Next.js admin shell
- Express API
- MongoDB models
- BullMQ scheduler + queue
- Recorder worker skeleton
- Zoom-first vertical slice
- S3-compatible artifact upload
- Basic auth and seeded admin user
- Dashboard / meetings / jobs / recordings pages

## Still requires live validation
- Real browser selectors for Zoom guest flows
- Google Meet guest/auth flow selector validation
- Teams browser guest/auth flow selector validation
- Webex browser guest flow selector validation
- Real FFmpeg screen + audio capture
- Production hardening and RBAC

## Safe MVP expectation
- Base deployment assumes 2 parallel recordings
- Scale concurrency by adding worker capacity
- Browser-based flows only
