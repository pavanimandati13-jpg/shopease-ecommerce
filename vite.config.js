import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/shopease-ecommerce/",
  plugins: [react()],
});