import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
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

const upsellTemplatePath = path.resolve(
  import.meta.dirname,
  "public/upsell/index.html",
);

const upsellVariants = {
  upsell: { basePath: "/upsell/", kiwifyId: "GsjGxdn" },
  // Kiwify issues a separate identifier for each checkout offer.
  upsell2: { basePath: "/upsell2/", kiwifyId: "rHmD3pb" },
} as const;

const upsellResources = {
  "styles.css": "text/css; charset=utf-8",
  "i18n.js": "text/javascript; charset=utf-8",
  "script.js": "text/javascript; charset=utf-8",
} as const;

function renderUpsellPage(variant: keyof typeof upsellVariants): string {
  const template = fs.readFileSync(upsellTemplatePath, "utf8");
  const config = upsellVariants[variant];

  if (
    !template.includes('<base href="/upsell/">') ||
    !template.includes("GsjGxdn")
  ) {
    throw new Error("The shared upsell page is missing its route or checkout marker.");
  }

  return template
    .replace('<base href="/upsell/">', `<base href="${config.basePath}">`)
    .replaceAll("GsjGxdn", config.kiwifyId);
}

function addUpsellRouteMiddleware(middlewares: import("vite").Connect.Server) {
  const staticRoutes: Record<string, keyof typeof upsellVariants> = {
    "/upsell/": "upsell",
    "/upsell": "upsell",
    "/upsell2/": "upsell2",
    "/upsell2": "upsell2",
  };

  middlewares.use((req, res, next) => {
    const url = req.url?.split("?")[0] ?? "";
    const upsell2Resource = url.match(
      /^\/upsell2\/(styles\.css|i18n\.js|script\.js)$/,
    )?.[1] as keyof typeof upsellResources | undefined;
    if (upsell2Resource) {
      const resourcePath = path.resolve(
        import.meta.dirname,
        "public/upsell",
        upsell2Resource,
      );
      res.setHeader("Content-Type", upsellResources[upsell2Resource]);
      res.end(fs.readFileSync(resourcePath));
      return;
    }

    const variant = staticRoutes[url];
    if (!variant) {
      next();
      return;
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(renderUpsellPage(variant));
  });
}

// Serve both offer variants in development and preview, then emit the
// Kiwify-specific second route in the production build.
function staticHtmlPlugin(): import("vite").Plugin {
  return {
    name: "static-html-pages",
    configureServer(server) {
      addUpsellRouteMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      addUpsellRouteMiddleware(server.middlewares);
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "upsell2/index.html",
        source: renderUpsellPage("upsell2"),
      });
      for (const resourceName of Object.keys(upsellResources)) {
        this.emitFile({
          type: "asset",
          fileName: `upsell2/${resourceName}`,
          source: fs.readFileSync(
            path.resolve(import.meta.dirname, "public/upsell", resourceName),
          ),
        });
      }
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    staticHtmlPlugin(),
    react(),
    tailwindcss({ optimize: false }),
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
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
