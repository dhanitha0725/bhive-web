---
target: BHive homepage and consultation flow
total_score: 21
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 3
target_identity: "file:C:\\Users\\dhani\\Downloads\\BHive\\behive_web\\bhive-web\\src\\app\\page.tsx"
target_fingerprint: "sha256:2e5d7d85ef81e20083d314a96af97eb9438cea5b86e9fad2d44ba8fb9b06b4fe"
target_path: "C:\\Users\\dhani\\Downloads\\BHive\\behive_web\\bhive-web\\src\\app\\page.tsx"
timestamp: 2026-11-26T19-02-00Z
slug: src-app-page-tsx
---
Method: dual-agent (A: /root/design_review · B: /root/detector_review)

# BHive homepage and consultation critique

## Design health

| # | Heuristic | Score | Evidence |
|---|---|---|---|
| 1 | Visibility of system status | 1/4 | Confirmation promises a follow-up even though the handler logs the request and sends no notification. |
| 2 | Match between system and real world | 2/4 | “Book” opens a contact request. Audit and call promises overlap. |
| 3 | User control and freedom | 3/4 | Escape and close work, and focus returns to the trigger. |
| 4 | Consistency and standards | 1/4 | Two audit-labeled actions open different dialog states. |
| 5 | Error prevention | 2/4 | Field labels, examples, and validation help. Channel readiness is unchecked. |
| 6 | Recognition over recall | 3/4 | The buttons are visible, while the clearest audience comparison comes later. |
| 7 | Flexibility and efficiency | 2/4 | Two contact routes are visible. Neither is backed by a verified handoff in the checked source. |
| 8 | Aesthetic and minimalist design | 2/4 | Readable hero, with oversized demo proof and a dense consultation dialog. |
| 9 | Error recovery | 3/4 | Field errors preserve entered values. The WhatsApp fallback uses a placeholder. |
| 10 | Help and documentation | 2/4 | The FAQ exists, while consultation expectations vary by entry point. |
| | **Total** | **21/40 · Acceptable** | All 10 heuristics apply. |

## Design specificity and overall impression

The curved storefront strip, Sinhala signage, and blue handwritten emphasis give the hero recognizable local character. The two starting points for established businesses and founders show the clearest product distinction, but appear after conversion prompts and the large work showcase. The first impression creates interest. Demo proof then creates a trust dip before the page makes its strongest case for relevance.

The visual review checked desktop at 1440 × 900, mobile at 390 × 844, and both consultation layouts. The independent detector found zero matches across 23 homepage and consultation markup files. Browser inspection surfaced offer, navigation, and form issues outside the detector findings.

## What works

- The whitespace and restrained palette let the headline breathe alongside the local imagery.
- The established-business and founder paths describe different deliverables.
- The native dialog supports Escape and focus restoration. The form has clear labels and validation near the fields.

## Priority issues

1. **P0 · The consultation flow lacks a verified handoff.** The WhatsApp link points to a configured placeholder. The form handler only logs requests and confirms a WhatsApp reply within 24 hours. Confirm the business number, connect lead delivery to a monitored destination, and tie success copy to actual acceptance. `$impeccable harden`. Evidence: `src/config/site.ts:10`, `src/app/api/leads/route.ts:59`, `src/lib/leads/adapters.ts:39`.
2. **P1 · The hero leaves visitors to guess which offer fits.** The useful audience comparison sits below the work showcase. The established-business audit action opens the consultation state, and the founder’s 30-minute wording leads to a 15-minute flow. Put the two audience entry points near the hero, clarify what each visitor receives, and pass explicit offer types through each button. `$impeccable clarify`. Evidence: `src/components/sections/how-it-works-section.tsx:38`, `src/components/providers/consultation-provider.tsx:45`.
3. **P1 · Demo proof looks like a verified outcome.** At desktop size, the illustrative label and the “+180% Inquiries” claim were roughly a viewport apart. The client logo strip is outside the proof flag. Apply the owner-verification gate to every proof surface. Put the demo label directly beside any illustrative metric kept for review. `$impeccable harden`. Evidence: `src/app/page.tsx:89`, `src/app/page.tsx:100`, `src/components/sections/selected-work-section.tsx:128`.
4. **P1 · The mobile dialog makes the next step hard to spot.** At 390 × 844 the submit action started below the visible panel, and the white text on the green WhatsApp button has roughly 2:1 contrast. Shorten the first form view, make the need and next step clear, and raise the button contrast. `$impeccable adapt`. Evidence: `src/components/dialogs/consultation-dialog.tsx:122`, `src/components/dialogs/consultation-dialog.tsx:167`.
5. **P2 · Mobile navigation only appears after scrolling.** The top of the homepage exposes logo and Contact. Surface the menu alongside Contact so visitors can find Services or Work immediately. `$impeccable adapt`. Evidence: `src/components/sections/hero-section.tsx:726`, `src/components/layout/header.tsx:45`.

## Cognitive load and visitor friction

Four of eight cognitive checks failed: single focus, chunking, one decision at a time, and minimal choices. Grouping, visual hierarchy, working memory, and progressive disclosure passed. The desktop first viewport offers seven actions excluding the logo. The dialog shows two contact routes and four required fields together.

- First-time owner: choosing an audit or call requires guessing which fits the business and what happens after clicking.
- Distracted mobile visitor: the prominent WhatsApp route has a placeholder destination, and the form’s next action starts off-screen.
- Skeptical prospect: the biggest outcome figure can appear after its demo label has scrolled away.

## Minor observations

The desktop dialog logo rendered as a white rectangle. The FAQ opens on freelance commissions while the question about getting started sits last. The active services selector is conveyed visually without an exposed selected state.

## Questions to consider

What would a founder choose from the first screen if they never reached the two-path section? What owner-approved artifact could deliver the credibility currently asked of the demo percentage?
