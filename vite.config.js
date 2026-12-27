import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { musicPlaylist } from "./scripts/verifyMusic.js";

export default defineConfig({
  plugins: [react(), musicPlaylist()],
});
