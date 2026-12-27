import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { checkPublishedMusic } from "./scripts/verifyMusic.js";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "verify-portfolio-music",
      apply: "build",
      buildStart: checkPublishedMusic,
    },
  ],
});
