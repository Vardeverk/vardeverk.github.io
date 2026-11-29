# Site plan

Five pages in each language, and a not-found page. The text for every section is in `copy-no.md` and `copy-en.md`, under the same section names.

## Pages and URLs

| Page | Norwegian (`/`) | English (`/en/`) |
|---|---|---|
| Home | `/` | `/en/` |
| How it works | `/slik-virker-det/` | `/en/how-it-works/` |
| About | `/om/` | `/en/about/` |
| Contact | `/kontakt/` | `/en/contact/` |
| Privacy | `/personvern/` | `/en/privacy/` |

A later language gets its own folder, such as `/de/`, with the same five pages.

## Navigation

- **Header:** wordmark linking to the language's home page; How it works, About, Contact; the language switch.
- **Language switch:** a text link to the same page in the other language. No automatic redirect by browser language.
- **Footer:** company details when they exist, the contact address placeholder, a link to Privacy, and the language switch.

## Home

| Section | Purpose | Components |
|---|---|---|
| Hero | Say what Vardeverk does in one view, with one primary action | Wordmark in the header, one primary button, one quiet link |
| The problem | Three sourced figures that show why the decision before writing matters | Three figures in the `figure` style, with source lines |
| The products | One verdict, two ways in, then a review | `PhaseTrack` with Verdict, Review, and Draft; Draft stays `upcoming` |
| Example verdict | Show what a researcher receives | `VerdictCard`, `DecisionBadge`, `ScoreMeter`; labelled as an illustration |
| The five verdicts | Name all five, and say that most honest verdicts are not "Proceed" | Five `DecisionBadge` items with word and glyph |
| How the verdicts will be checked | Say what calibration is, and that it is not yet shown | Text only |
| Who it is for | Researchers; departments and groups; research-support offices | Three plain blocks |
| Status and invitation | State where Vardeverk stands and invite pilot partners | One primary button |

## How it works

| Section | Purpose |
|---|---|
| What goes in | The idea, the researcher's profile, and the call |
| Four steps | Extract, decide, route, explain |
| What a verdict shows | The six parts of a decision, in the design system's order |
| Automatic and expert-checked | The two kinds of verdict and how each is marked |
| Review | What Vardeverk Review does with a full draft |
| What Vardeverk does not do | It does not write the proposal, and it does not guarantee funding |
| Where it starts | The first funding schemes covered |
| Your material | How unpublished ideas are handled. Publish only the statements the user has confirmed. |

## About

| Section | Purpose |
|---|---|
| The name | What *varde* and *verk* mean |
| The company | What Vardeverk is and where it is based |
| Founder | Name, credentials, and biography from `people.md` |
| Advisors | Names and affiliations, only those cleared in `internal/advisors.md`. Leave the section out if none is cleared. |
| Company details | Legal name, organization number, and address, when they exist |

## Contact

The form, the contact address placeholder, and one sentence on what to write about. See `contact.md`.

## Privacy

What the site collects, who processes it, and how to ask for access or deletion. See `contact.md` and the copy files.

## Decisions of 29 November 2026

- Norwegian at `/`, English at `/en/`, confirmed. The Norwegian pages use the language code `nb`; the `x-default` alternate points to the Norwegian page.
- Light theme only in version one. The dark tokens stay in `tokens.css`.
- Favicon: the letter V from the wordmark SVG, ink on paper, as SVG with PNG fallbacks.
- Contact stays out of the navigation and the sitemap, and is marked `noindex`, until the Formspree endpoint exists. The primary buttons link to it.
- The "Your material" section of How it works is left out until the user confirms each statement.
- The Advisors section and the company details are left out until consent and the registration exist.
- One `404.html` for both languages, Norwegian first.

## On every page

- One idea per view, left-aligned, text at most seven columns wide.
- One primary button per view at most.
- A page title and a meta description from the copy files.
- The status of the products is stated wherever a product is described: in development, pilots planned for 2027.
