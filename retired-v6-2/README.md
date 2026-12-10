# Retired in V6.2 (moved here, not deleted)

These files are no longer part of the build (`tsconfig.json` only includes `src/`):

- `HeroBackground.tsx` — ShaderGradient 3D hero background (three.js). Removed: 1,091 KB raw / 267 KB gzip chunk, felt heavy.
- `SplashCursor.tsx`, `CursorEffect.tsx` — React Bits Splash Cursor (WebGL fluid trail following the mouse). Removed: heavy on RAM/GPU, stuttered while scrolling.
- `ui/marquee.tsx` — Magic UI Marquee, unused since V6.

To bring one back, move it into `src/components/` and reinstall its dependencies (see the V6 backup `C:\Users\Lenovo\_RESPALDO_DAMUSI_V6_2_\package.json`).
