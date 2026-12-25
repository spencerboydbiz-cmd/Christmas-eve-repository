# Christmas Eve — The Smith Family Premiere

A private holiday film premiere site for the Smith family documentary filmed on December 24, 2026.

## Local development

```bash
npm install
npm run dev
```

The HLS documentary stream lives in `public/video/` for local playback (`playlist.m3u8` and `seg_000.ts`–`seg_026.ts`). Those large files are published through app storage rather than the git upload.

Guestbook notes and premiere reactions persist in Postgres when `DATABASE_URL` is set, and in local PGlite otherwise.
