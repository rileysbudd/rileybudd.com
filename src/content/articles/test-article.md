---
title: 'Test Article'
description: 'A test article proving the content pipeline: markdown file in, rendered page out.'
author: 'Riley Budd'
publishedDate: 2026-12-14
tags: ['meta']
---

This article exists to prove the pipeline. It is a markdown file in
`src/content/articles/`, and everything around it — the page shell, the
byline above, the entry on the [articles index](/articles) — was generated
from its frontmatter and this body at build time.

## What it exercises

- Frontmatter validated against the schema in `src/content.config.ts`
- Markdown rendering: headings, lists, links, `inline code`, and blocks:

> Content is data, layout is a template. Redesign the site and every
> article updates at the next build without being touched.

```ts
const article = 'just a file';
```

When real articles arrive, this one can be deleted — or kept as a
reference for the format.
