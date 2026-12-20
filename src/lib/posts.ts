import { getCollection } from 'astro:content';

/** 取得文章，新到舊排序。正式 build 會排除 draft，dev 時仍看得到。 */
export async function getPosts() {
	const posts = await getCollection('posts', ({ data }) => !import.meta.env.PROD || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
