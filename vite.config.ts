import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true, // allows describe/it/expect without importing
    environment: "jsdom", // required for DOM testing
    setupFiles: ["./src/setupTests.ts"], // runtime jest-dom matchers
    include: ["src/**/*.{test,spec}.{ts,tsx}"], // optional, specify test files
  },
});
