// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.fontsource(),
      // Specify weights that are actually used
      weights: [400, 500, 600, 700],
      // Specify styles that are actually used
      styles: ["normal"],
      // Download only font files for characters used on the page
      subsets: ["latin", "cyrillic"],
      // Download more font formats
      formats: ["woff2", "woff"],
    },
    {
      name: "JetBrains Mono",
      cssVariable: "--font-jetbrains-mono",
      provider: fontProviders.fontsource(),
      // Download only font files for characters used on the page
      subsets: ["latin", "latin-ext"],
      // Use a fallback font family matching the intended appearance
      fallbacks: ["monospace"],
    },
    {
      provider: fontProviders.local(),
      name: "Bookerly",
      cssVariable: "--font-bookerly",
      options: {
          variants: [
              {
                  weight: 400,
                  style: "normal",
                  src: ["./src/assets/fonts/Bookerly-Regular.ttf"]
              },
              {
                  weight: 400,
                  style: "italic",
                  src: ["./src/assets/fonts/Bookerly-Italic.ttf"]
              },
              {
                  weight: 700,
                  style: "normal",
                  src: ["./src/assets/fonts/Bookerly-Bold.ttf"]
              },
              {
                  weight: 700,
                  style: "italic",
                  src: ["./src/assets/fonts/Bookerly-BoldItalic.ttf"]
              },
              {
                  weight: 300,
                  style: "normal",
                  src: ["./src/assets/fonts/Bookerly-Light.ttf"]
              },
              {
                  weight: 300,
                  style: "italic",
                  src: ["./src/assets/fonts/Bookerly-LightItalic.ttf"]
              }
          ]
      },
    }
],

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [icon()]
});