/**
 * 目前使用的風格。
 * - name：寫到 <html data-theme>，對應 src/styles/themes/<name>.css。
 * - clouds：是否載入雲的裝飾（src/components/Clouds.astro）。
 */
export const THEME = {
	name: 'sky',
	clouds: true,
} as const;
