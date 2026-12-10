import { defineConfig } from 'astro/config';
import { rehypeAinewsDates } from './src/rehype-ainews-dates.js';
import { ainewsRedirects, aidbMoveRedirects } from './src/ainews-redirects.mjs';
import { fileURLToPath } from 'node:url';

// Static full-text search: after every build, Pagefind indexes the finished HTML
// (only elements marked data-pagefind-body) into dist/pagefind/. No server needed.
// Set PAGEFIND=0 to skip (faster local builds).
const pagefind = () => ({
    name: 'pagefind',
    hooks: {
        'astro:build:done': async ({ dir, logger }) => {
            if (process.env.PAGEFIND === '0') return logger.info('skipped (PAGEFIND=0)');
            const { createIndex, close } = await import('pagefind');
            const site = fileURLToPath(dir);
            const t = Date.now();
            const { index, errors } = await createIndex({});
            if (!index) throw new Error('pagefind: ' + errors.join('; '));
            const added = await index.addDirectory({ path: site });
            if (added.errors.length) throw new Error('pagefind: ' + added.errors.join('; '));
            const out = await index.writeFiles({ outputPath: site + 'pagefind' });
            if (out.errors.length) throw new Error('pagefind: ' + out.errors.join('; '));
            await close();
            logger.info(`indexed ${added.page_count} pages in ${((Date.now() - t) / 1000).toFixed(1)}s`);
        },
    },
});

// https://astro.build/config
export default defineConfig({
    integrations: [pagefind()],
    redirects: { ...aidbMoveRedirects, ...ainewsRedirects },
    markdown: {
        rehypePlugins: [rehypeAinewsDates],
    },
    site: process.env.SITE || 'https://divyavanmahajan.github.io',
    base: process.env.BASE || '/',
    vite: {
        server: {
            allowedHosts: ['picodvm-blog.tuns.sh', '.tuns.sh', '.ts.net', 'localhost', '127.0.0.1'],
        },
    },
});
