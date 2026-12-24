import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin, type ViteDevServer } from "vite";

// Run the Vercel functions in api/ during local development.
function vitePluginLocalApi(): Plugin {
  return {
    name: "local-api",
    configureServer(server: ViteDevServer) {
      server.middlewares.use(async (req, res, next) => {
        const name = req.url?.split("?")[0].match(/^\/api\/(csrf|plan-journey|subscribe)$/)?.[1];
        if (!name) return next();
        let raw = "";
        for await (const chunk of req) { raw += chunk; if (raw.length > 10_000) break; }
        let body: unknown;
        try { body = raw ? JSON.parse(raw) : undefined; } catch { body = undefined; }
        const reply = {
          status(code: number) { res.statusCode = code; return reply; },
          json(payload: unknown) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(payload)); },
          setHeader(key: string, value: string) { res.setHeader(key, value); },
        };
        const module = await server.ssrLoadModule(path.join(import.meta.dirname, "api", `${name}.ts`));
        await module.default({ method: req.method, headers: req.headers, body }, reply);
      });
    },
  };
}

export default defineConfig({
  // Sample reviews are for the preview only: an indexable (public) build drops them.
  define: { __SHOW_SAMPLES__: JSON.stringify(process.env.SITE_INDEXABLE !== "true") },
  plugins: [react(), tailwindcss(), jsxLocPlugin(), vitePluginLocalApi()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  envDir: path.resolve(import.meta.dirname),
  root: path.resolve(import.meta.dirname, "client"),
  publicDir: path.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    host: true,
    allowedHosts: ["localhost", "127.0.0.1"],
    fs: {
      strict: true,
      // Setting deny replaces Vite's defaults, so they are repeated here first. Then dotfiles.
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.*"],
    },
  },
});
