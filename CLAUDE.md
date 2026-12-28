# kachdan.com: working rules

This is Dan Kachula's public portfolio. Copy and claims are approved by Dan word for word.

- Never invent, rewrite or "improve" copy, numbers or claims. Change only the lines asked for.
- No em dashes, and no dashes used as sentence connectors. Use commas and periods.
- Numerals for numbers, American spelling, Title Case job titles.
- No client names, logos, people's names or client data in anything public. Field report case study uses roles and the invented company "Ridgeline Interiors".
- No Moody's confidential screens or data.
- Keep edits surgical. Build and check desktop, phone, dark and light mode before pushing.
- Every push to `main` deploys to kachdan.com within a minute or two.

## Project map

- `src/App.tsx` holds the parts: Hero, the 4 case studies, all recommendations, `workCards`, the top bar and the "Next" link. Look a card up with `cardFor(id)`, never by its place in the list.
- `src/HomePage.tsx` is the short home page, started by `src/home.tsx`: FlumeKit card, case study cards, 3 recommendations.
- Each case study has its own page in `work/<id>/index.html`, and all recommendations are at `recommendations/index.html`. They all load `src/inner.tsx`, which reads `data-page`. New pages also go in `vite.config.ts`.
- Every case study opens with `Summary` (the problem, what I did, what changed). Dan approved those words.
- Old links like `/#case-ai-build` are sent to the new pages by a small script in `index.html`. Keep it.
- `src/components/primitives.tsx` holds the shared building blocks (Eyebrow, MetaStrip, MetricBand, ProseSection, PullQuote, DiagramFrame). Reuse them for new sections.
- `src/index.css` holds the color tokens for light and dark mode. The site always loads in light mode, and the toggle to dark is not remembered.
- `field-report/index.html` and `src/field-report.tsx` are the every-screen page for case study 04, at kachdan.com/field-report/. Screen data lives in `src/components/fieldReportScreens.ts`.
- Images live in `src/assets/`. Case study 04 screens are WebP exports at 2x from the cleaned Figma file.

## How changes get made

- Copy is drafted and approved by Dan in a doc before it goes on the site. Never write new copy straight into the code.
- Run `npm install` then `npm run dev` for a local preview. Check desktop, phone width, dark and light mode.
- Pull before editing. Another session may have pushed changes.
- Pushing to `main` runs the GitHub Actions workflow and publishes to kachdan.com in about a minute. Check the Actions tab if a change does not appear.
- The domain is managed in Spaceship. kachdan.com points at GitHub Pages, and HTTPS is enforced. Don't change DNS without asking Dan.

## Resume

- The public resume is `public/Dan_Kachula_Resume.pdf`, served at kachdan.com/Dan_Kachula_Resume.pdf. The Resume link in the top menu opens it in a new tab. Never add a download attribute.
- It must match Dan's current resume exactly, except it has no phone number. Email, LinkedIn, kachdan.com and Charlotte, NC stay.
- When Dan updates his resume, replace this file with the new version, keeping the same filename and path. Run `python3 scripts/check_resume.py` before pushing. The deploy also runs it and stops if a phone number appears in the text or metadata.

## Search and sharing

- Dan wants the site off search engines. Every page has `noindex`, and `public/robots.txt` closes the site except to the bots that build share cards. Don't open it without asking him.
- Share pictures: `public/share-home.png` for the site, `public/share-flumekit.png` for the design system page.

## Analytics

- Microsoft Clarity (project "kachdan.com portfolio", id z91ei7wmsr, in Dan's kachdan@gmail.com Clarity account) is in the head of `index.html` and `field-report/index.html`. Any new page gets the same snippet.
