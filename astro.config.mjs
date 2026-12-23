import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import netlify from '@astrojs/netlify';


// https://astro.build/config
export default defineConfig({
	site: 'https://nkauj.com/',
	output: "server",
	adapter: netlify(),
	integrations: [
		mdx(),
		sitemap(
			{
				changefreq: 'daily',
				priority: 1,
				lastmod: new Date()
			}
		),
		partytown({
			config: {
				forward: ['dataLayer.push']
			}
		}),
	]
});