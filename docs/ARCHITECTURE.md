# Architecture Summary

## Services
- admin-web: Next.js admin dashboard
- api-server: Express API + MongoDB models + storage service
- scheduler: scans due jobs and pushes BullMQ jobs
- recorder-worker: consumes queue jobs and runs platform adapters

## Vertical slice
1. Admin creates meeting
2. API validates and stores meeting
3. API creates recording job
4. Scheduler marks due jobs as queued and pushes them to BullMQ
5. Worker consumes queued job
6. Worker resolves platform adapter
7. Worker starts mock recording artifact
8. Worker uploads artifact to S3-compatible storage
9. Worker updates job state and events
10. Admin sees status and recording link

## Worker strategy
- one job = one isolated worker run
- concurrency starts at 2
- scale by adding more worker containers

## Platform adapters
- Zoom implemented first
- Google Meet / Teams / Webex scaffolded for live selector validation
