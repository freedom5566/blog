/**
 * 標籤對照表：顯示名稱 → 網址用的英文 slug（標籤頁是 /tags/<slug>/）。
 *
 * - 文章 frontmatter 的 `tags` 只寫顯示名稱（可以是中文），slug 只存在這個檔。
 * - 名稱要跟文章裡寫的完全一樣（含大小寫）。
 * - slug 只用小寫英文、數字與連字號。標籤頁上線後不要改 slug，改了等於換網址。
 * - 文章用了這裡沒有的標籤：照樣顯示成純文字，不做連結，build 時印出警告。
 * - 新增標籤：在這裡加一行，再到文章的 `tags` 使用。
 */
export const TAGS = [
	{ name: '電腦', slug: 'computer' },
	{ name: '網域', slug: 'domain' },
	{ name: 'DIY', slug: 'diy' },
	{ name: 'AI', slug: 'ai' },
	{ name: '心情分享', slug: 'mood' },
	{ name: '面試', slug: 'interview' },
	{ name: '運動', slug: 'sports' },
] as const;

const slugByName = new Map<string, string>(TAGS.map(({ name, slug }) => [name, slug]));

/** 由顯示名稱查 slug；對照表沒有這個標籤時回傳 undefined。 */
export function getTagSlug(name: string): string | undefined {
	return slugByName.get(name);
}
