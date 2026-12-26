// @ts-check

import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';
import { defineConfig, fontProviders } from 'astro/config';
import { markdownImages } from './src/lib/markdown-images.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.freedomthenwhat.com',
	integrations: [sitemap(), vue()],
	markdown: {
		// 程式碼區塊用 prose.css 的單色樣式，不做語法上色。
		syntaxHighlight: false,
		// 替文章圖片補上寬高與 lazy load。
		processor: satteri({ hastPlugins: [markdownImages] }),
	},
	fonts: [
		{
			// build 時從 Google Fonts 下載並自架在 /_astro/fonts/，瀏覽器不會連到 Google。
			// 中文字型被切成約 100 個 unicode-range 分片，瀏覽器只下載頁面用到的分片。
			provider: fontProviders.google(),
			name: 'Noto Sans TC',
			cssVariable: '--font-noto-sans-tc',
			// 可變字型：用一個範圍涵蓋 400、500、700，避免每個字重各產生一組 @font-face。
			weights: ['400 700'],
			styles: ['normal'],
			fallbacks: ['system-ui', 'sans-serif'],
			// 自動產生的 fallback 會把 Arial 放大到 197%（以中文字寬估算），
			// 字型載入前英數字會變得很大，所以關掉。
			optimizedFallbacks: false,
		},
	],
});
