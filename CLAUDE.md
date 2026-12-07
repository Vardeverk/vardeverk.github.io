# Vardeverk website

Public website for Vardeverk at https://vardeverk.no, kept in this repository (`Vardeverk/vardeverk.github.io`) and published with GitHub Pages.

Vardeverk tells researchers, and the offices that support them, which funding calls are worth a proposal before the writing starts, and reviews the draft the way a panel would before it goes in. Readers of the site are researchers, departments, research-support offices, and funders, first in Norway and then internationally. The site should read like a research office or a public agency, and like a product company. It should not read like a startup, a consultancy, or an agency.

## Where things stand

- The company is being registered as Vardeverk AS, in Oslo.
- The products are in development. Pilots with researchers and research-support offices are planned for 2027. Nothing is validated yet, and the site says so plainly.
- Version one is in Norwegian and English. German comes next, then other languages.

## This repository is public

Everything committed here can be read by anyone. Two consequences:

- **`internal/` is local only.** It is listed in `.gitignore` and holds the design system copy, the project background, the list of what is held back, the advisors, and the contact address. Never commit it, never force-add it, and never copy text from it into a committed file unless that text is meant for the site. Before every commit, check that `git status` shows nothing under `internal/`.
- **Committed files carry only publishable material.** That includes this file, `content/`, `references/`, and `site/`.

If `internal/` is missing, stop and ask the user for it. Do not rebuild it from memory.

## Rules

- **The design system decides the look.** Colors, type, spacing, radius, components, icons, logo, and motion come from `internal/design-system/`. Read `overview.md` first, then the topic file for whatever you are touching, and a component's `usage.md` before using that component. Do not introduce other fonts, colors, gradients, shadows on cards, pill shapes, or emoji. If something needed is missing, ask before inventing it.
- **What the site ships from the design system.** Copy `tokens.css`, `components/bundle.css`, and the logo SVGs into `site/`. Nothing else from `internal/` goes into `site/`.
- **Motion is restrained.** Fades and position changes only, 150–200 ms, ease-out, no bounce, no scale or blur effects, nothing that loops. Everything works with `prefers-reduced-motion` and with JavaScript off. This limit outranks any skill's own motion defaults.
- **Voice.** Follow `internal/design-system/voice.md`: lead with the decision, keep claims precise, no exclamation marks, no hype words. AI is part of the method, not the product. Never promise funding, and never suggest that every opportunity should go ahead.
- **Names.** Always "Vardeverk" in full, never "Varde" or "VARDEVERK". The products are Vardeverk Screen, Vardeverk Map, Vardeverk Review, and Vardeverk Draft, in English in every language, with "Vardeverk" in front on first mention. The logo is the wordmark SVG, never live text, and no symbol is approved.
- **Product story.** Verdict first: Screen and Map are two ways into one verdict, then Review per proposal. Draft gets one sentence as what comes later.
- **Only `content/` is publishable.** Site copy, facts, and structure come from `content/`. Anything else is a draft that the user approves before it is built: new sentences, numbers, names, dates, or claims.
- **Never on the site:** prices; names of customers, partners, or funders; people other than those the user has cleared; dates and quantities beyond what `content/` states; competitors by name; names of models or vendors; anything beyond research funding; a statistic that is not in `content/facts.md`. `internal/held-back.md` has the specifics.
- **People.** The founder appears as in `content/people.md`. Advisors appear by name only as listed in `internal/advisors.md`, and each one only when that file marks their consent as confirmed. The design system's rule against naming advisors applies to decks, not to this site.
- **Languages.** Norwegian (bokmål) is served at `/` and English at `/en/`. Each language has its own folder with the same page set, a visible language switch, `lang` attributes, and `hreflang` links. All text lives in `content/copy-<language>.md`. Keep text out of images and CSS, so that a language can be added by adding one copy file and one folder.
- **Contact.** Build the contact address and the form as `content/contact.md` describes. The plain address never appears in any committed file or in served HTML.
- **Third parties.** Formspree, for the contact form, is the only third-party service. Self-host Schibsted Grotesk in weights 400, 500, and 600. No analytics, trackers, cookies, or embedded third-party content.
- **Accessibility.** Text contrast 4.5:1 or better, real `<button>` and `<a>` elements, a visible focus ring, and every state shown with a word as well as a color. Pages work at 375 px and 1440 px, by keyboard alone, and with JavaScript off.
- **Company details.** Do not write "AS", an organization number, or an address until the user provides them. When they exist, they go in the footer of every page.
- **Tools.** The GitHub CLI (`gh`) is installed and signed in. Use it for repository and Pages settings, workflow runs, and deployment checks.
- **Publishing.** Only `site/` is published. Ask before the first push to `main`, and before any change to DNS or repository settings.
- **No README files.** This file is the only explanatory document. Keep the index current when files are added, moved, or removed.

## Index

| Path | What it is |
|---|---|
| `CLAUDE.md` | Purpose, status, rules, and this index |
| `.gitignore` | Keeps `internal/`, local tool state, and test screenshots out of the repository |
| `.gitattributes` | Keeps line endings LF and marks fonts and images binary |
| `content/site-plan.md` | Pages, sections, navigation, URLs, and what each section is for |
| `content/copy-en.md` | English text for every page, with the source of each block |
| `content/copy-no.md` | Norwegian text for every page, with the source of each block |
| `content/products.md` | Product facts, the five verdicts, and the example verdict card |
| `content/people.md` | The founder and the advisors: names, role lines, biographies, LinkedIn addresses, and the rules for photographs |
| `content/facts.md` | Every figure the site may state, with wording, source, and check date |
| `content/contact.md` | How the contact address, the form, and the privacy note work |
| `references/website.bib` | Sources for `content/facts.md`, in BibTeX |
| `site/` | The published website: five pages per language, Norwegian at the root and English under `en/`, plus `404.html` for both languages, `sitemap.xml`, and `robots.txt` |
| `site/assets/tokens.css`, `site/assets/bundle.css` | Copies of the design system's tokens and component bundle. Do not edit; replace from `internal/design-system/` |
| `site/assets/site.css` | The site's own styles: fonts, type scale, grid and heading rail, bands, the home title field, the title field of the inner pages, the two-plate cairn (ink key line over an offset colour plate) on the title fields and in dashed outline on the not-found page, the small verdict glyphs, charts, the product flow, verdict tiles with drawn verdicts, the calibration sketch, the step row, the people block with portraits, forms, dark footer, and the motion section |
| `site/assets/fonts/` | Schibsted Grotesk, self-hosted as two variable woff2 subsets, with its Open Font License |
| `site/assets/people/` | Portraits for the About page, one `.jpg` per person, named as `content/people.md` says. The folder exists once the first photograph is supplied; until then the page shows initials |
| `site/assets/logos/` | The wordmark and the reversed wordmark. The descriptor lockups are not shipped while the descriptor is unsettled |
| `site/assets/email-obfuscate.js` | Builds the contact address in the browser from character codes |
| `site/assets/form.js` | Contact form: error words next to the field, background send, confirmation in place, native fallback |
| `site/assets/motion.js` | Adds the `js` class and reveals the groups marked `data-reveal` once they scroll into view |
| `site/assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og-image.png` | The letter V from the wordmark as favicon; the title field as the Open Graph image: the wordmark and the two-plate cairn on its ground line, on sand |
| `.github/workflows/pages.yml` | GitHub Pages deployment of `site/` only, on push to `main` |
| `.claude/`, `.impeccable/`, `.playwright-mcp/` | Local tool state and test screenshots, ignored |
| `internal/` | Local only, not committed |
| `internal/background.md` | Project background: company, audiences, product status, decisions |
| `internal/held-back.md` | What stays off the site, why, and when it can be published |
| `internal/advisors.md` | Advisors to list by name, with consent status and the open points per person |
| `internal/addresses.md` | Contact address and form endpoint |
| `internal/open-questions.md` | Decisions and inputs the user still owes |
| `internal/design-system/` | Copy of the Vardeverk design system, version `1795954972-d6c2`, copied 29 November 2026. Do not edit; ask the user for a fresh copy. |
| `internal/design-system/overview.md` | Principles, how to use the system, brand architecture, names and addresses, logo status |
| `internal/design-system/tokens.css` | CSS variables for color (light and dark), type family, spacing, radius, shadow |
| `internal/design-system/tokens.json` | The same tokens with usage notes, and the type scale |
| `internal/design-system/color.md`, `type-and-layout.md`, `iconography.md` | Color roles, type, spacing, grid, the motion rule, the cairn motif, and the icon set |
| `internal/design-system/voice.md`, `copy-de.md` | Voice, approved messaging in three languages, and the full German copy |
| `internal/design-system/decisions.md` | The five verdicts and how a decision is displayed |
| `internal/design-system/deliverables.md`, `decks.md` | Rules for documents, the website, and decks |
| `internal/design-system/logo.md` | Wordmark rules and the status of the symbol exploration |
| `internal/design-system/components/` | `bundle.css` (styles and the 42 icons), and `usage.md` and `preview.html` per component |
| `internal/design-system/assets/logos/` | Wordmark, reversed wordmark, and descriptor lockups as SVG |
