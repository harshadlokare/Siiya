import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages project URL: https://harshadlokare.github.io/Siiya/
export default defineConfig({
  base: process.env.BASE_PATH ?? "/Siiya/",
  plugins: [react(), tailwindcss()],
});
