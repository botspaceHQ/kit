import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { viteSingleFile } from "vite-plugin-singlefile"

// The preview page: `npm run dev`, or `npm run build` for one self-contained preview/index.html.
// dist/ is the npm package (scripts/build.ts).
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: { outDir: "preview", emptyOutDir: true },
})
