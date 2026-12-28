import type { CollectionEntry } from 'astro:content';
import { TAGS, getTagSlug } from '../tags';
import { getPosts } from './posts';

type Post = CollectionEntry<'posts'>;

export interface TagSummary {
	/** 顯示名稱（文章 frontmatter 裡寫的） */
	name: string;
	/** 網址用的 slug：/tags/<slug>/ */
	slug: string;
	/** 使用這個標籤的文章篇數（跟 getPosts() 一樣，正式 build 不含 draft） */
	count: number;
}

export function hasTag(post: Post, name: string) {
	return post.data.tags.includes(name);
}

// 同一篇文章的同一個標籤只警告一次（這個函式每次 build 會被呼叫不只一次）。
const warned = new Set<string>();

function warnUnknownTags(posts: Post[]) {
	for (const post of posts) {
		for (const tag of post.data.tags) {
			const key = `${post.id}\n${tag}`;
			if (getTagSlug(tag) || warned.has(key)) continue;
			warned.add(key);
			console.warn(
				`[tags] 文章「${post.data.title}」（${post.filePath ?? post.id}）用了對照表沒有的標籤「${tag}」：` +
					'會顯示成純文字，不做連結。要有標籤頁請把它加進 src/tags.ts。',
			);
		}
	}
}

/**
 * 有文章在用的標籤，篇數多的在前；篇數相同時照 src/tags.ts 的順序。
 * 對照表裡有、但沒有文章使用的標籤不會出現（也就不會有標籤頁）。
 */
export async function getTagSummaries(): Promise<TagSummary[]> {
	const posts = await getPosts();
	warnUnknownTags(posts);
	return TAGS.map(({ name, slug }) => ({
		name,
		slug,
		count: posts.filter((post) => hasTag(post, name)).length,
	}))
		.filter(({ count }) => count > 0)
		.sort((a, b) => b.count - a.count);
}
