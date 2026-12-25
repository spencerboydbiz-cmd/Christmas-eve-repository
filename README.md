# Christmas Eve — The Smith Family Premiere

A holiday film premiere site for the Smith family documentary filmed on December 24, 2026.

Live on GitHub Pages: https://spencerboydbiz-cmd.github.io/Christmas-eve-repository/

## Local development

```bash
npm install
npm run dev
```

The static export is built with `npm run build` into `out/`.

The HLS documentary stream lives in `public/video/` (`playlist.m3u8` and `seg_000.ts`–`seg_026.ts`).

Guestbook notes and premiere reactions persist in the browser with `localStorage`.
