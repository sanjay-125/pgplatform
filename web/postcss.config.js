import { fileURLToPath } from 'node:url';

// Resolve Tailwind's config explicitly because the build runs from the repo root, not from web/.
export default {
  plugins: {
    tailwindcss: { config: fileURLToPath(new URL('./tailwind.config.js', import.meta.url)) },
    autoprefixer: {},
  },
}
