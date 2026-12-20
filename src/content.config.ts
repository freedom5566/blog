import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	// 文章放在 src/ 之外的 content/posts/，只收純 .md。
	// glob() loader 會以 frontmatter 的 `slug` 當作 entry id，網址因此不依賴檔名。
	loader: glob({ base: './content/posts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		description: z.string(),
		draft: z.boolean().default(false),
		slug: z.string().min(1),
	}),
});

export const collections = { posts };
