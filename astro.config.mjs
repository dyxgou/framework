// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
	vite: {
		plugins: [tailwindcss()],
	},

	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: "Playfair Display Variable",
			weights: [500],
			styles: ["italic"],
			cssVariable: "--font-play",
		},
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-inter",
			weights: [500],
			styles: ["normal"],
		},
	],

	integrations: [svelte()],
});

