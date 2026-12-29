# Roadmap

Direction, open questions, and parked ideas for rileybudd.com.
Settled decisions live in `AGENTS.md`; this file is for what is not settled yet.

## Now

- **Hybrid home page** (decided 2026-12-26): home (`/`) becomes one scrolling
  page with hash-anchored sections (`/#home`, `/#work`, `/#writing`,
  `/#contact`); deeper content stays on real pages (`/work`, `/writing`,
  `/writing/<slug>`). Dock buttons smooth-scroll on home, navigate to the
  anchored section from other pages; active icon follows scroll position
  (scroll-spy) on home. Essays keep their own URLs and flat reading layout.
  - Gated on: what goes in the home sections (see conversion goal below).

## Next

- **Writing pipeline**: finish and publish real essays (currently test essays
  only). Drafts live in Notion under Writing → "Articles that should exist:";
  "Poker Table Economics" and "The Great Dick Measuring Contest" are the
  active ones. Essays are markdown/MDX in `src/content/essays/`.
- **`/work` content**: replace the placeholder with selected work and numbers.
- **`/contact`**: decide whether it survives as its own page or the home
  `/#contact` section replaces it.

## Open questions

- **Conversion goal** (raised 2026-12-17): what is the site for — selective
  consulting clients, research collaborators/funders, or readers/audience?
  Gates home section content and the primary call to action. No sections
  authorized until decided.
- **Surfacing post-2024 work** on the home page (resume ends in 2024;
  National Review GTM/GA4, Digital Will Ads, agent-memory research are not
  on it).
- **Writing nav icon**: `pen-tool` (current) vs `edit-2` (clearer at small
  size). Undecided.
- **Code-style header tags** (e.g. `<name>Riley Budd</name>`): sparing
  signature recommended; placement (wordmark / ProfileCard / all h1s)
  undecided, none built.
- **Aesthetic intensity**: cyber-3D glass system vs toning down toward
  big-site neutrality. No tone-down decision; current direction kept.
- **Leftover Vercel project**: kill not yet confirmed done.
- **Supabase**: connection purpose not yet stated.
- **Social/OG images** (raised 2026-12-28): site-wide consideration — shared
  links should unfurl with a real image (e.g. sim screenshot for
  /work/hybrid-power, which could double as the /work card thumbnail).
  Needs a default OG image plus per-page overrides in the layout.

## Parked / declined

- **3D spatial navigation** (considered 2026-12-26): all content as cards in
  3D space, navigation moves focus between them. Declined in favor of the
  hybrid hash-scrolling home; essays need flat readable pages regardless.
- **Astro View Transitions**: tried 2026-12-18, removed — Chrome's snapshot
  capture composited the masked grid/glass background as solid cyan blocks
  on Pixel Chrome. Replaced by the hand-rolled mini-router. Do not retry
  without a reason to believe the snapshot issue is fixed.
