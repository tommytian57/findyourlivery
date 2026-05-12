import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// The FlightRadar24 API key MUST stay server-side. We read it from
// `.env.local` (ignored by git) and only use it inside Vite's dev proxy, so it
// never ends up in the browser bundle. For production, run the app behind a
// small Node/serverless function that performs the same token injection.
//
// Required:
//   FR24_API_TOKEN=<your bearer token>
// Optional:
//   FR24_API_BASE=https://fr24api.flightradar24.com/api   (default)
//   FR24_API_VERSION=v1                                    (default)
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const fr24Base =
    env.FR24_API_BASE?.replace(/\/$/, "") ||
    "https://fr24api.flightradar24.com/api";
  const fr24Version = env.FR24_API_VERSION || "v1";
  const fr24Token = env.FR24_API_TOKEN || "";

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/fr24": {
          target: fr24Base,
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/api\/fr24/, ""),
          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq) => {
              if (fr24Token) {
                proxyReq.setHeader("Authorization", `Bearer ${fr24Token}`);
              }
              proxyReq.setHeader("Accept", "application/json");
              proxyReq.setHeader("Accept-Version", fr24Version);
            });
          },
        },
      },
    },
  };
});
