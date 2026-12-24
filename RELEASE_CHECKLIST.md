# Portfolio release checklist

Use this checklist on the production build and again on the deployed portfolio before sending the link to a recruiter. These are expected results from the current implementation, not a record of previously executed tests.

## Build and deployment

- [ ] Follow the [local setup](README.md#local-development), including lint, build and typecheck. Open the production preview with `npm start`.
- [ ] Open the homepage at desktop and mobile widths. Check for missing images, overflowing content, and browser console errors.
- [ ] Download `/Ayush-Yadav-Resume.pdf` and confirm that the PDF is the intended current résumé.
- [ ] Confirm all project source links and the available live project links open the intended destinations; check the GitHub and LinkedIn profiles.
- [ ] Verify the canonical and Open Graph URL match `data/site.ts`; `/robots.txt` should list the deployed sitemap, and `/sitemap.xml` should contain the homepage. Open `/opengraph-image` and `/twitter-image` to verify the social preview images load.

## Six browser demos

Start with a fresh page so each demo is reset. No external AI service or database is needed.

| Demo | Action | Expected result |
| --- | --- | --- |
| CodeSense | Run tests, Apply fix, Rerun tests, Start over | First run: 1/2 passed; empty list gives TypeError. Fixed run: 2/2 passed, empty list returns null; Start over resets the sample. |
| Sentinel | Merge all three weights; Reset network, disconnect nodes 1 and 2, merge again | First average: 0.62. With only node 3 online: 0.93. Last active node cannot be disconnected. |
| Real-Time Chat | Send `projects`, then `contact` | Scripted replies describe projects and contact respectively; sending is disabled during the reply delay. |
| VedaAI | Select Computing, choose Stack, then Queue; choose Space | Incorrect then correct feedback; new subject clears the previous answer. |
| Low Light | Select Village then Flowers, drag divider, toggle Reference | Saved PSNR changes from 15.27 dB to 26.05 dB; divider moves and comparison switches from model output to reference. |
| DPI Engine | With video.test selected by default, run trace; deselect it and run again | First run: 2 forwarded, 1 filtered; second run: 3 forwarded, 0 filtered. This is fictional sample traffic. |

## Lab tour and portfolio pages

- [ ] Pause and resume the 60-second tour, move through all five stops and close with Escape.
- [ ] Complete all six demos and reload. The stars and trophy remain on the same browser.
- [ ] Refresh `/?project=sentinel#work` and verify the Sentinel demo. Try each architecture stage on all six project pages, open all three notes and follow the demo links.
- [ ] Open the recruiter overview on mobile and check the résumé, email, project and profile links.
- [ ] Open Stats, select a contest and inspect the profile links. Simulate missing profile data and confirm the résumé fallback labels.
- [ ] Ask Byte which AI project a recruiter should try, then ask how it works and switch to a full-stack role. Expect CodeSense, its architecture, then Real-Time Chat.
- [ ] Check that weather presets and cat interactions work in both themes. Under reduced motion the effects should stay still.

## Accessibility and navigation

- [ ] Tab through controls and activate the Byte dialog, choose a project, reopen the dialog, and close with Escape. Make sure focus remains usable.
- [ ] Open the mobile menu, navigate to a section, then open again and dismiss with Escape.
- [ ] Toggle List view; all six descriptions and source links should be visible. Switch back and verify project selection and Surprise me.
- [ ] Toggle dark theme and pause animations; reload and confirm preferences persist. Check the operating system reduced-motion preference too.
- [ ] With JavaScript disabled, confirm project descriptions and contact/résumé links remain available.

Record the commit SHA, deployed URL, checks completed, and any failures when validating a release. Avoid reporting unrun checks as passed.
