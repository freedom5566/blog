// 產生 /robots.txt：允許所有爬蟲，並指出 sitemap 的位置。
// 網址取自 astro.config.mjs 的 `site`，不寫死網域。
// 寫法來自 Astro 文件：https://docs.astro.build/en/guides/integrations-guide/sitemap/#sitemap-discovery
//
// Content-Signal 是站主對內容用途的聲明（2026-12-26 決定三項都允許）：
// search 搜尋索引、ai-input 把內容輸入 AI 模型、ai-train 訓練 AI 模型。
// 格式見 https://blog.cloudflare.com/content-signals-policy/
import type { APIRoute } from 'astro';

const getRobotsTxt = (sitemapURL: URL) => `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site }) => {
	const sitemapURL = new URL('sitemap-index.xml', site);
	return new Response(getRobotsTxt(sitemapURL));
};
