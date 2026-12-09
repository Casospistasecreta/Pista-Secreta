const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const net = require("node:net");
const path = require("node:path");

const artifactDir = path.resolve(__dirname, "..");
const outputDir = path.join(artifactDir, "dist", "public");
const artifactConfigPath = path.join(
  artifactDir,
  ".replit-artifact",
  "artifact.toml",
);

const build = spawnSync("pnpm", ["run", "build"], {
  cwd: artifactDir,
  env: {
    ...process.env,
    PORT: process.env.PORT || "23677",
    BASE_PATH: process.env.BASE_PATH || "/",
  },
  stdio: "inherit",
});

if (build.error) {
  throw build.error;
}
assert.equal(
  build.status,
  0,
  "the production build must succeed before checking upsell routes",
);

const routes = {
  upsell: {
    file: path.join(outputDir, "upsell", "index.html"),
    basePath: "/upsell/",
    kiwifyId: "GsjGxdn",
    otherKiwifyId: "rHmD3pb",
  },
  upsell2: {
    file: path.join(outputDir, "upsell2", "index.html"),
    basePath: "/upsell2/",
    kiwifyId: "rHmD3pb",
    otherKiwifyId: "GsjGxdn",
  },
};

const routePaths = [
  { path: "/upsell", routeName: "upsell" },
  { path: "/upsell/", routeName: "upsell" },
  { path: "/upsell2", routeName: "upsell2" },
  { path: "/upsell2/", routeName: "upsell2" },
];

const configuredRewrites = [
  ...fs
    .readFileSync(artifactConfigPath, "utf8")
    .matchAll(
      /\[\[services\.production\.rewrites\]\]\s*from = "([^"]+)"\s*to = "([^"]+)"/g,
    ),
].map((match) => [match[1], match[2]]);
assert.deepEqual(
  configuredRewrites.filter(([from]) =>
    ["/upsell", "/upsell/", "/upsell2", "/upsell2/"].includes(from),
  ),
  [
    ["/upsell", "/upsell/index.html"],
    ["/upsell/", "/upsell/index.html"],
    ["/upsell2", "/upsell2/index.html"],
    ["/upsell2/", "/upsell2/index.html"],
  ],
  "production rewrites must route both slash variants to their matching offer page",
);

function getResourceReference(html, tag, attribute, fileName) {
  const tagPattern = new RegExp(
    `<${tag}\\b[^>]*\\b${attribute}=["']([^"']+)["'][^>]*>`,
    "g",
  );
  const matches = [...html.matchAll(tagPattern)]
    .map((match) => match[1])
    .filter(
      (reference) =>
        path.posix.basename(
          new URL(reference, "https://example.test").pathname,
        ) === fileName,
    );

  assert.equal(matches.length, 1, `expected exactly one ${fileName} reference`);
  return matches[0];
}

const sharedResources = {
  styles: (html) => getResourceReference(html, "link", "href", "styles.css"),
  translation: (html) => getResourceReference(html, "script", "src", "i18n.js"),
  behavior: (html) => getResourceReference(html, "script", "src", "script.js"),
};

const expectedResources = {
  styles: { contentType: "text/css", marker: ".section" },
  translation: { contentType: "javascript", marker: '"pt-BR"' },
  behavior: { contentType: "javascript", marker: "function initUpsellAnalytics()" },
};

const builtPages = Object.entries(routes).map(([routeName, route]) => {
  assert.ok(
    fs.existsSync(route.file),
    `production page for /${routeName} must exist`,
  );
  const html = fs.readFileSync(route.file, "utf8");

  assert.ok(
    html.includes(`<base href="${route.basePath}">`),
    `/${routeName} must use its own base path`,
  );
  assert.ok(
    html.includes(route.kiwifyId),
    `/${routeName} must contain its expected Kiwify ID`,
  );
  assert.ok(
    !html.includes(route.otherKiwifyId),
    `/${routeName} must not contain the other offer's Kiwify ID`,
  );

  const resources = Object.fromEntries(
    Object.entries(sharedResources).map(([name, getReference]) => [
      name,
      getReference(html),
    ]),
  );
  return { routeName, route, resources };
});

assert.deepEqual(
  builtPages[0].resources,
  builtPages[1].resources,
  "both production routes must use matching relative resource names",
);

for (const { routeName, route, resources } of builtPages) {
  for (const [resourceName, reference] of Object.entries(resources)) {
    const resourcePath = new URL(
      reference,
      `https://example.test${route.basePath}`,
    ).pathname;
    assert.ok(
      resourcePath.startsWith(route.basePath),
      `/${routeName} ${resourceName} must resolve inside ${route.basePath}`,
    );
    const localPath = path.resolve(outputDir, `.${resourcePath}`);
    assert.ok(
      fs.existsSync(localPath),
      `/${routeName} production resource must exist: ${resourcePath}`,
    );
  }
}

function findFreePort() {
  return new Promise((resolve, reject) => {
    const listener = net.createServer();
    listener.once("error", reject);
    listener.listen(0, "127.0.0.1", () => {
      const address = listener.address();
      const port = typeof address === "object" && address ? address.port : 0;
      listener.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(child, url, getOutput) {
  const deadline = Date.now() + 15000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Vite preview exited before responding:\n${getOutput()}`);
    }
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // The preview server has not bound its port yet.
    }
    await delay(100);
  }
  throw new Error(`Vite preview did not start in time:\n${getOutput()}`);
}

async function stopServer(child) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  await new Promise((resolve) => {
    const timeout = setTimeout(() => {
      child.kill("SIGKILL");
      resolve();
    }, 3000);
    child.once("exit", () => {
      clearTimeout(timeout);
      resolve();
    });
    child.kill("SIGTERM");
  });
}

async function checkProductionRoutes() {
  const port = await findFreePort();
  const origin = `http://127.0.0.1:${port}`;
  let output = "";
  const preview = spawn(
    path.join(artifactDir, "node_modules", ".bin", "vite"),
    [
      "preview",
      "--config",
      "vite.config.ts",
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
      "--strictPort",
    ],
    {
      cwd: artifactDir,
      env: { ...process.env, PORT: String(port), BASE_PATH: "/" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  const capture = (chunk) => {
    output += chunk.toString();
  };
  preview.stdout.on("data", capture);
  preview.stderr.on("data", capture);

  try {
    await waitForServer(preview, `${origin}/`, () => output);
    for (const { path: routePath, routeName } of routePaths) {
      const response = await fetch(`${origin}${routePath}`);
      const html = await response.text();
      const route = routes[routeName];

      assert.equal(response.status, 200, `${routePath} must respond with HTTP 200`);
      assert.ok(
        html.includes(`<base href="${route.basePath}">`),
        `${routePath} must serve the ${routeName} base path`,
      );
      assert.ok(
        html.includes(route.kiwifyId),
        `${routePath} must contain its expected Kiwify ID`,
      );
      assert.ok(
        !html.includes(route.otherKiwifyId),
        `${routePath} must not contain the other offer's Kiwify ID`,
      );
      console.log(
        `${routePath} -> HTTP ${response.status}; Kiwify ${route.kiwifyId}`,
      );

      const resources = Object.fromEntries(
        Object.entries(sharedResources).map(([name, getReference]) => [
          name,
          getReference(html),
        ]),
      );
      for (const [resourceName, reference] of Object.entries(resources)) {
        const resourceUrl = new URL(reference, `${origin}${route.basePath}`);
        const resourceResponse = await fetch(resourceUrl);
        const body = await resourceResponse.text();
        const expected = expectedResources[resourceName];
        assert.equal(
          resourceResponse.status,
          200,
          `${routePath} ${resourceName} must return HTTP 200 at ${resourceUrl.pathname}`,
        );
        assert.ok(
          resourceResponse.headers
            .get("content-type")
            ?.includes(expected.contentType),
          `${routePath} ${resourceName} must return a ${expected.contentType} content type`,
        );
        assert.ok(
          body.includes(expected.marker),
          `${routePath} ${resourceName} must contain its expected content`,
        );
        assert.ok(
          !body.toLowerCase().includes("<!doctype html>"),
          `${routePath} ${resourceName} must not return an HTML fallback page`,
        );
        console.log(
          `${resourceUrl.pathname} -> HTTP ${resourceResponse.status}; ${resourceName} content verified`,
        );
      }
    }
  } finally {
    await stopServer(preview);
  }
}

async function main() {
  console.log(
    "Upsell production build checks passed: route-specific Kiwify IDs and route-specific offer resources.",
  );
  require("./test-upsell-i18n.cjs");
  await checkProductionRoutes();
  console.log("Upsell production HTTP route checks passed.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
