import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
var headers = {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp"
};
export default defineConfig({
    server: { headers: headers },
    preview: { headers: headers },
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: "index.html",
                comparaciones: "comparaciones/index.html"
            }
        }
    }
});
