import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Articles are markdown files in src/content/articles/, one file per article,
// filename becomes the slug (/articles/<filename>). The schema is the
// contract: a file that violates it fails the build instead of shipping
// broken. See AGENTS.md for why content lives in the repo, not a CMS.
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    // Used on the index page and as the meta/OG description. Required so
    // every article has one; relax to .optional() if that gets annoying.
    description: z.string(),
    // Plain string while there is one author. If contributors arrive, this
    // becomes a reference() to an authors collection.
    author: z.string(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Drafts are excluded from the build entirely, preview included.
    // Flip to false (or remove) to publish.
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
