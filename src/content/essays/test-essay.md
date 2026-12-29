---
title: 'Test Essay'
description: 'A test essay proving the content pipeline: markdown file in, rendered page out.'
author: 'Riley Budd'
publishedDate: 2026-12-14
draft: true
tags: ['meta']
---

This essay exists to prove the pipeline. It is a markdown file in
`src/content/essays/`, and everything around it — the page shell, the
byline above, the entry on the [essays index](/essays) — was generated
from its frontmatter and this body at build time.

## What it exercises

- Frontmatter validated against the schema in `src/content.config.ts`
- Markdown rendering: headings, lists, links, `inline code`, and blocks:

> Content is data, layout is a template. Redesign the site and every
> essay updates at the next build without being touched.

```ts
const essay = 'just a file';
```

When real essays arrive, this one can be deleted — or kept as a
reference for the format.
