// @ts-check
// Build 時替文章圖片補上 width、height 與 loading="lazy"。文章的 Markdown 不用配合。
//
// - width / height：瀏覽器在圖片下載前就能留好位置，版面不會跳。實際顯示大小仍由 prose.css 決定。
// - loading="lazy"：每篇的第一張圖照常立刻載入（可能在首屏），第二張起捲到附近才下載。
//
// 只處理 public/ 裡的圖（/images/...）；外部圖片與相對路徑不動。
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const publicDir = new URL('../../public/', import.meta.url);

/** @typedef {NonNullable<import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins']>[number]} HastPlugin */

/**
 * 寫成函式：每篇文章各自重新計數。
 * @type {Extract<HastPlugin, (...args: any[]) => any>}
 */
export const markdownImages = () => {
	let count = 0;

	return {
		name: 'markdown-images',
		element: {
			filter: ['img'],
			async visit(node, ctx) {
				const isFirst = count++ === 0;
				const src = node.properties.src;
				if (typeof src !== 'string' || !src.startsWith('/') || src.startsWith('//')) return;

				if (!isFirst) ctx.setProperty(node, 'loading', 'lazy');

				const file = fileURLToPath(new URL(`.${src}`, publicDir));
				try {
					// autoOrient 是套用 EXIF 旋轉後的尺寸，手機直拍的照片才不會寬高顛倒。
					const { autoOrient } = await sharp(file).metadata();
					ctx.setProperty(node, 'width', autoOrient.width);
					ctx.setProperty(node, 'height', autoOrient.height);
				} catch {
					console.warn(`[markdown-images] 讀不到圖片，沒有補上寬高：${src}`);
				}
			},
		},
	};
};
