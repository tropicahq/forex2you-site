import path from "node:path";
import adonisjs from "@adonisjs/vite/client";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        adonisjs({
            entrypoints: [
                "resources/css/app.css",
                "resources/js/main.tsx",
                "resources/js/script.ts",
            ],
            reload: ["resources/views/**/*.edge"],
        }),
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./resources/js"),
        },
    },
});
//# sourceMappingURL=vite.config.js.map