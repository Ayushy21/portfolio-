# Ayush’s Lab

Ayush Yadav’s software engineering portfolio, built with the Next.js 16 App Router, React 19 and TypeScript. The interactive workshop and project list share a single page.

**Live portfolio:** [ayushyadav21.vercel.app](https://ayushyadav21.vercel.app/)

## Local development

Use Node.js 20.9 or later.

```sh
git clone https://github.com/Ayushy21/portfolio-.git
cd portfolio-
npm ci
npm run dev
```

Visit http://localhost:3000. No API credentials are needed for the six built-in browser demos.

Before sharing a new deployment, stop the dev server and run:

```sh
npm run lint
npm run build
npm run typecheck
npm start
```

Build before type-checking on a fresh clone so Next.js can generate its route types. `npm start` serves the production build; open the URL it prints.

## Explore the workshop

- **Recruiter view** opens a printable [overview](https://ayushyadav21.vercel.app/recruiter). **60s tour** visits five stops with pause, previous, next and close controls.
- Each cartridge has a shareable workbench URL such as `/?project=sentinel#work` and a dedicated page at `/projects/sentinel`. Each architecture diagram has four selectable stages. `data/lab.ts` supplies the diagrams and engineering notes.
- Completing a demo saves a star in local storage. Collect all six for a trophy. Tap the weather button to cycle through the scenes. Auto uses the visitor’s local clock and month.
- The trophy shelf fetches `/api/stats` near the viewport. It reads the public GitHub contribution calendar, LeetCode counts via the public faisalshohag mirror, and Codeforces user info. Responses are cached for an hour on the CDN, or five minutes if a source fails. Missing values fall back to labeled résumé milestones or a link to the original profile.
- Byte ranks portfolio projects locally using TF-IDF similarity against role examples in `lib/recommend.ts`. Unmatched questions can use an already available browser language model to pick an approved response. It never requests a model download. The recordings cover the prepared reply, with project-specific details in text.

- Open **Ask Byte** in the lower right, or choose voice or chat from the robot’s menu. Ask about Ayush’s experience, education, résumé, skills, or any featured project. Follow up with “What was it built with?” or “Next project.”
- Byte matches questions to 21 prepared English replies in the browser. The transcript stays in memory for up to 30 turns and clears when you reset or reload. Text replies are silent until you choose Listen or enable automatic voice replies. A microphone question turns on voice replies unless you explicitly muted them.
- On supported browsers, tapping the microphone starts a single speech recognition session. The browser may use its own online speech service. Closing Byte, switching tabs, or pressing Cancel stops listening. The portfolio has no speech upload endpoint or API key.
- Select the robot to meet Byte, the monitor for CodeSense, the dish for Sentinel, the balloon for contact details or the cat to pet it.
- Use the header controls to change themes, pause motion and turn on optional sounds. Theme and motion preferences persist locally. System reduced motion takes priority.
- The six demos run in the browser. CodeSense tests a sample function before and after a patch. Sentinel demonstrates aggregation with three sample weights. Chat uses scripted replies. VedaAI uses sample questions, and the DPI Engine simulates traffic with three fictional sites.
- Low Light shows saved model results. The slider compares a low-light input with the model output or the reference photo. The image and PSNR values come from the [project notebook](https://github.com/Ayushy21/low-light-image-enhancement/blob/main/low-light-code-proj.ipynb). Keep the dimensions of `public/low-light-comparison.webp` in sync with the crop positions in `MoreDemos.tsx` and `app/workbench.css`.
- List view shows all projects with source links, live links where available and expandable engineering notes. The project descriptions and career stages also work without JavaScript.
- Explore four steps of the internship workflow, flip the campus illustration and open the toolkit categories.

## Content and assets

- The floating assistant lives in `components/portfolio/ByteAssistant.tsx` and `useByteVoice.ts`. `lib/byte.ts` maps questions to answers and `public/byte/` holds the matching Sound recordings. Keep the wording in sync with each MP3 when updating an answer.
- `app/page.tsx` composes the site. `app/globals.css` contains the responsive layouts and theme variables. `app/workbench.css` styles the project selector and new demos, and `app/motion.css` handles the workshop animations and motion controls.
- `components/portfolio/Workshop.tsx`, `Workbench.tsx`, `Demos.tsx`, `MoreDemos.tsx` and `FieldNotes.tsx` contain the interactions. Navigation and sound live in `components/navigation/Navbar.tsx`.
- `data/portfolio.ts` holds the featured projects and skills. Each project ID matches a demo in `Workbench.tsx` and an icon in `Pixel.tsx`. Older case studies in `data/projects.ts` are not published on this page.
- `data/site.ts` contains social links, email, résumé path and canonical URL. The canonical deployment URL is currently `https://ayushyadav21.vercel.app`; keep it consistent with the metadata, sitemap and robots routes before publishing. `data/experience.ts` and `data/achievements.ts` supply career and coding details.
- `public/` contains the résumé PDF and original generated WebP artwork. The character and campus are illustrative. Keep day and night images aligned with each other and the percentage-based workshop controls.
- Fonts are bundled through Fontsource. The pixel graphics in `components/portfolio/Pixel.tsx` are shared with `app/icon.tsx` and `lib/og.tsx`.

## Checks before publishing

Test keyboard access to the robot dialog, navigation and project demos, including Escape to dismiss the dialog and mobile menu. Check both themes, narrow screens, reduced motion, the résumé download and the published project links.
