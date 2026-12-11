import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3000",
        configure(proxy) {
          // The API may be stopped while the React page is still running.
          proxy.on("error", (_error, _request, response) => {
            if (response.headersSent) return;
            response.writeHead(502, { "Content-Type": "application/json" });
            response.end(JSON.stringify({ error: { message: "Server answered 502." } }));
          });
        }
      }
    }
  }
});
