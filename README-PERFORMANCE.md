# Performance and responsive fixes

- Moved runtime image assets to `public/assets/images` and converted the image set to WebP to reduce transfer size while preserving the original aspect ratios.
- Corrected all runtime image URLs so they resolve in Vite production builds (the previous `/src/assets/images/...` URLs were not production-safe).
- Kept Framer Motion and the existing animation components intact.
- Reduced expensive backdrop blur on narrow/slow-update devices without disabling animations.
- Added overflow and media sizing safeguards for narrow screens.

## Build verification

Run `npm install` (or `bun install`) and then `npm run build` and `npm run lint`.
The build could not be executed in this environment because package registry access was unavailable and dependencies were not present locally.
