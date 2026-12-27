# Boomsivtham
React 19, strict TypeScript, Tailwind CSS 3.4 and Vite. Use Node.js 22.12+ and npm.

## Local development
Run npm ci, then npm run dev. Open the local URL printed by Vite.

## Production
Run npm run build, then node check.mjs to check both pages. Run npm run preview to preview the generated site. Deploy the contents of dist at the root of a static host with directory indexes. The build includes / and /services/. Do not double-click the HTML files.

## Editing
- src/App.tsx contains the navigation, comparison slider, logo, square duct, service finder and quote review.
- src/services.ts contains the service text, tasks and guides.
- src/styles.css uses Tailwind @apply and custom container queries. The palette is in tailwind.config.cjs.
- public contains the two image sheets. The photos are illustrations.
- Set VITE_QUOTE_EMAIL in .env.local to prefill the email recipient. VITE_CLEANING_VIDEO optionally points to a public MP4 URL. Rebuild after changes. These variables are public.
- The form opens a draft in the visitor's email app. No server stores or sends requests. Check client claims and figures before publishing. This export is independent of Framer.
