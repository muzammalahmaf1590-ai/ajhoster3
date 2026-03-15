import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const rawPort = process.env.PORT;

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH;

if (!basePath) {
  throw new Error(
    "BASE_PATH environment variable is required but was not provided.",
  );
}

const domainCheckPlugin = {
  name: "domain-check-api",
  configureServer(server: import("vite").ViteDevServer) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.includes("/api/domains/check")) return next();
      try {
        const urlObj = new URL(req.url, "http://localhost");
        const domain = (urlObj.searchParams.get("domain") ?? "").toLowerCase();
        if (!domain || !/^[a-z0-9-]+\.[a-z]{2,}$/.test(domain)) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ error: "Invalid domain" }));
        }
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        let available: boolean | null = null;
        try {
          const r = await fetch(`https://rdap.org/domain/${domain}`, {
            signal: ctrl.signal,
            headers: { Accept: "application/rdap+json,application/json" },
            redirect: "follow",
          });
          clearTimeout(timer);
          if (r.status === 404) available = true;
          else if (r.status === 200) available = false;
        } catch {
          clearTimeout(timer);
        }
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ domain, available }));
      } catch {
        next();
      }
    });
  },
};

export default defineConfig({
  base: basePath,
  plugins: [
    domainCheckPlugin,
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
