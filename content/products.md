# Products

Facts about the products, the five verdicts, and the example verdict card. The wording for the pages is in the copy files; this file is what that wording rests on.

## Brand architecture

| Name | What it is | Status on the site |
|---|---|---|
| Vardeverk | The company and the umbrella. Always written in full. | |
| Vardeverk Screen | A go/no-go verdict on one idea for a named call. The automatic verdict is free; a check by an expert is paid. | In development; pilots planned for 2027 |
| Vardeverk Map | The calls that fit a profile, found by a crawler and delivered as a newsletter or as a call map. | In development; pilots planned for 2027 |
| Vardeverk Review | An evaluator-style review of a full draft, per proposal. | In development; pilots planned for 2027 |
| Vardeverk Draft | Proposal development with the researcher. | Later. One sentence only. |

- Screen and Map are two routes to the same verdict, not two products to choose between.
- A verdict weighs fit, eligibility, competitiveness, readiness, and effort.
- Review comes after the decision to write and before submission.
- The site states no prices. "Free" for the automatic verdict and "paid" for the expert check are the only statements about cost.

## The five verdicts

| Verdict | Norwegian | `data-verdict` | Glyph |
|---|---|---|---|
| Proceed | Gå videre | `proceed` | Three stones, complete cairn |
| Proceed with conditions | Gå videre med forbehold | `conditions` | Three stones, capstone outlined |
| Strengthen before proceeding | Styrk før dere går videre | `strengthen` | Two stones |
| Do not proceed | Ikke gå videre | `stop` | One stone |
| Insufficient evidence | Utilstrekkelig grunnlag | `unknown` | Three stones in dashed outline |

Every verdict shows its word and its glyph as well as its color. Never show a colored state on its own.

## Two kinds of verdict

| Kind | Cost | How the card marks it |
|---|---|---|
| Automatic | Free | Says that no person has checked it |
| Expert-checked | Paid | Names who signed it off: the founder for now, former evaluators later |

Never present an automatic verdict as reviewed by a person.

## Example verdict card

An illustration for the home page, built with `VerdictCard`, `DecisionBadge`, and `ScoreMeter`. The researcher is fictional and the numbers are invented. The label under the card says so in every language.

The verdict, the 24% and the 9%, the four scores, the two conditions, the second scheme, and the expected-value line come from the master deck's mock-up. The range, the evidence lines, the weaknesses, and the next decision point were added for the site so that the card has every field the design system requires. The user approves these additions.

| Field | English | Norwegian |
|---|---|---|
| Context line | ERC Starting Grant 2027 · Panel LS7 · Dr A. Example | ERC Starting Grant 2027 · Panel LS7 · Dr. A. Eksempel |
| Verdict | Proceed with conditions | Gå videre med forbehold |
| Recommendation | Proceed with conditions. The idea fits the call, and two gaps should be closed before the writing starts. | Gå videre med forbehold. Ideen passer til utlysningen, og to mangler bør lukkes før skrivingen begynner. |
| Confidence | 24% estimated chance of funding. Range 15–35%. Call average: about 9%. | 24 % anslått sjanse for innvilgelse. Intervall 15–35 %. Snitt for utlysningen: omtrent 9 %. |
| Kind of verdict | Automatic verdict. Not checked by a person. | Automatisk vurdering. Ikke kontrollert av en person. |
| Score: fit with call | 8 of 10 | 8 av 10 |
| Score: track record | 6 of 10 | 6 av 10 |
| Score: novelty | 8 of 10 | 8 av 10 |
| Score: feasibility | 6 of 10 | 6 av 10 |
| Evidence 1 | The research question falls within the panel's stated scope. Source: call text. | Forskningsspørsmålet ligger innenfor panelets beskrevne fagområde. Kilde: utlysningsteksten. |
| Evidence 2 | Two first-author papers in the field in the last three years. Source: publication list. | To førsteforfatterartikler på feltet de siste tre årene. Kilde: publikasjonslisten. |
| Weakness 1 | No preliminary data for Aim 2. | Ingen foreløpige data for delmål 2. |
| Weakness 2 | No collaborator named for the main method. | Ingen samarbeidspartner oppgitt for hovedmetoden. |
| Condition 1 | Add preliminary data for Aim 2. | Legg til foreløpige data for delmål 2. |
| Condition 2 | Name a methods collaborator. | Oppgi en samarbeidspartner for metoden. |
| Also fits | FRIPRO, early-career researcher project | FRIPRO, forskerprosjekt for tidlig karriere |
| Next decision point | A new verdict once the preliminary data are in. | Ny vurdering når de foreløpige dataene foreligger. |
| What applying is worth | 24% × €1.5 million ≈ €360,000 expected, for about 40 working days of writing. | 24 % × 1,5 millioner euro ≈ 360 000 euro i forventet verdi, for omtrent 40 arbeidsdager med skriving. |

Field labels, in the design system's `label` style:

| English | Norwegian |
|---|---|
| Recommendation | Anbefaling |
| Confidence | Sikkerhet |
| Evidence | Grunnlag |
| Weaknesses | Svakheter |
| Conditions | Forbehold |
| Next decision | Neste beslutning |
| Scores | Skårer |
| Fit with call | Samsvar med utlysningen |
| Track record | Merittering |
| Novelty | Nyhetsverdi |
| Feasibility | Gjennomførbarhet |
| Also fits | Passer også til |
| What applying is worth | Hva søknaden er verdt |

The last seven rows were added for the build and approved by the user on 29 November 2026. The scores stay in `fjord`. Only the verdict takes a status color.
