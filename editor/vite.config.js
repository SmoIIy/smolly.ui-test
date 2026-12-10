import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [svelte()],
    base: "/admin",
    server: {
        proxy: {
            "/api": "http://localhost:3000",
            "/uploads": "http://localhost:3000",
        },
    },
});
