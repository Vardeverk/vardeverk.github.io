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

- **Header:** wordmark linking to the language's home page; Home, How it works, About, Contact; the language switch.
- **Language switch:** a text link to the same page in the other language. No automatic redirect by browser language.
- **Footer:** company details when they exist, the contact address placeholder, a link to Privacy, and the language switch.

## Home

| Section | Purpose | Components |
|---|---|---|
| Hero | Say what Vardeverk does in one view, with one primary action | Wordmark in the header, one primary button, one quiet link; beside the text, the block-and-stone composition of the design system's cover |
| The problem | Three sourced figures that show why the decision before writing matters | Three figures in the `figure` style, with source lines; above each, a small chart without words: one unit in ten, the 30 to 50 day span, ten proposals stacked with one funded |
| The products | One verdict, two ways in, then a review | `PhaseTrack` with Verdict, Review, and Draft as the skeleton of the section; Screen and Map hang under the Verdict stop; Draft stays `upcoming` |
| Example verdict | Show what a researcher receives | `VerdictCard` and `ScoreMeter` on a full-width `fjord` band; labelled as an illustration beside the heading |
| The five verdicts | Name all five, and say that most honest verdicts are not "Proceed" | Five tiles in the status colour pairs, each with the verdict word and the verdict drawn as a cairn in two plates: a stone is an ink line and a colour plate, a missing plate marks a condition, and dashed outlines mark insufficient evidence |
| How the verdicts will be checked | Say what calibration is, and that it is not yet shown | Text only |
| Who it is for | Researchers; departments and groups; research-support offices | Three plain blocks |
| Status and invitation | State where Vardeverk stands and invite pilot partners | One primary button, on a `fjord` band in type alone |

### Home, deck narrative of 29 November 2026

The user asked for a more visionary home page built on the master deck. The table above is the earlier plan. The home page now runs in this order, and the new copy is listed in the copy files as pending approval.

| Section | Purpose | Form |
|---|---|---|
| Title | The deck's title slide: the short line, the pitch line, one paragraph, one primary button, the status | Full-height sand field with the two-plate cairn of four stones on its ground line; statement type up to 96 px |
| The problem | The three sourced figures | Three cards, the third on fjord, each with its small chart |
| The turn | Navigation before acceleration | A band in the dark tokens with the principle in statement type |
| The solution | Write fewer, and make each one count | Two step cards, the six-against-three illustration, and a fjord card with the 90–150 working days |
| The product | Two ways in, one verdict, then a review; Draft later | Screen and Map, the verdict on fjord, Review and a dashed Draft card; the loop line beneath |
| Example output | What the researcher gets | The verdict card on a fjord band |
| The five verdicts | All five, with word and glyph | Five tiles in the status colour pairs |
| Proof | How the verdicts will be checked | The calibration sketch beside three steps, the third on fjord; the "not yet validated" note |
| Who it is for | The three audiences | Three blocks with icons |
| The ask | Take part in a pilot | A fjord band with a closing statement, and the invitation, in type alone |

Type: the home page uses one statement size above the design system's scale, up to 96 px on a wide screen. The deck sets its title at 60 pt on a 960 pt slide, which is the same proportion. Everything else keeps to the steps of the scale.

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

## Inner pages, third pass of 29 November 2026

The user asked for better inner pages, and for the advisors, photographs, fuller biographies, and LinkedIn links on one page. The tables above are the earlier plan. The inner pages now run as follows. New copy is listed in `people.md` and the copy files as pending approval.

- **Every inner page** opens with a sand title field under the sand header: the page heading in display type, a line beneath it where the page has one, and the cairn of the home page, at one size on every page, standing on the lower edge. How it works and About close with the invitation to a pilot on a fjord band.
- **How it works.** What goes in, as three cards with icons. The four steps as a numbered row standing on the slab of the two libraries. What a verdict shows, beside the plan of the card. Automatic and expert-checked, as two cards. Vardeverk Review. "Vardeverk does not write the proposal." as a statement band in the dark tokens. Where it starts, with the status note.
- **About.** The title field carries the sentence about the name and the two-plate cairn. Then the company, the founder, and the advisors, all on this one page. The founder block has a portrait, the name with degrees, a LinkedIn link, two opening sentences, four points, and the credentials under the portrait. The advisors are a list of four, each with a portrait, name and degrees, a role line, a short biography, and a LinkedIn link, followed by the note that they advise in a personal capacity.
- **Portraits.** Square, black and white. Until a photograph is supplied the slot shows the person's initials on sand. See `people.md`.
- **Contact, Privacy, Not found.** The same title field. The page that does not exist shows the three stones as dashed outlines.

## Decisions of 29 November 2026

- Norwegian at `/`, English at `/en/`, confirmed. The Norwegian pages use the language code `nb`; the `x-default` alternate points to the Norwegian page.
- Light theme only in version one. The dark tokens stay in `tokens.css`.
- Favicon: the letter V from the wordmark SVG, ink on paper, as SVG with PNG fallbacks.
- Contact is in the navigation and the sitemap since 29 November 2026, when the Formspree form was connected.
- The "Your material" section of How it works is left out until the user confirms each statement.
- The Advisors section and the company details are left out until consent and the registration exist.
- One `404.html` for both languages, Norwegian first.

## Visual design, second pass of 29 November 2026

The user asked for a stronger visual design inside the design system. No copy changed.

- The composition follows the design system's cover: plain blocks in paper, sand, fjord, and ink, stacked stones, and one clay capstone per view.
- Evidence sits beside the text: the charts in the problem section, the verdict card, the plan of the card on How it works, and the founder's credentials.
- Inner pages use a heading rail: the section heading in the first four columns and the content from the sixth. Each page head carries the two-plate cairn standing on its rule, the same drawing and size on every inner page; the not-found page shows it in dashed outline without plates.
- The status of the products appears in a sunken note with the `info` icon.
- The footer uses the design system's dark tokens as the block the page stands on. This is not a dark mode; the site stays light only.
- Icons from the design system's set mark the two ways in, the three audiences, the three inputs, and the two kinds of verdict. Each sits next to its label.
- The Open Graph image is the cover composition with the wordmark, and no other text.
- Type uses only the steps of the design system's scale. Motion stays within the rule: the hero stones and the title-field cairn settle on load, and the phase track, the verdict card, and the five tiles reveal once on scroll; on the home hero the key lines settle first and the colour plates then fade in.

## On every page

- One idea per view, left-aligned, text at most seven columns wide.
- One primary button per view at most.
- A page title and a meta description from the copy files.
- The status of the products is stated wherever a product is described: in development, pilots planned for 2027.
