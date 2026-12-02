const baseUrl = (process.env.SMOKE_BASE_URL || "https://sky-view-store-preview.onrender.com").replace(/\/$/, "");

const checks = [
  {
    path: "/",
    label: "Storefront homepage",
    expected: "text/html",
    validate: async (response) => {
      const html = await response.text();
      if (!html.toLowerCase().includes("sky view")) {
        throw new Error("Homepage response did not contain the Sky View brand");
      }
      for (const [header, expected] of [
        ["x-frame-options", "DENY"],
        ["x-content-type-options", "nosniff"],
      ]) {
        if (response.headers.get(header)?.toLowerCase() !== expected.toLowerCase()) {
          throw new Error(`Missing or incorrect security header: ${header}`);
        }
      }
      return "brand and security headers verified";
    },
  },
  {
    path: "/api/health",
    label: "Health endpoint",
    expected: "application/json",
    validate: async (response) => {
      const payload = await response.json();
      if (payload?.status !== "ok") {
        throw new Error("Health response did not contain status=ok");
      }
      if (!response.headers.get("cache-control")?.includes("no-store")) {
        throw new Error("Health response must disable caching");
      }
      return "status=ok, no-store";
    },
  },
  {
    path: "/api/auth/google/nonce",
    label: "Google sign-in nonce",
    expected: "application/json",
    expectedStatuses: [200, 503],
    validate: async (response) => {
      if (![200, 503].includes(response.status)) {
        throw new Error(`Unexpected Google sign-in configuration status: ${response.status}`);
      }
      if (!response.headers.get("cache-control")?.includes("no-store")) {
        throw new Error("Google sign-in nonce response must disable caching");
      }
      const payload = await response.json();
      if (response.status === 200 && (typeof payload?.nonce !== "string" || !payload.nonce)) {
        throw new Error("Configured Google sign-in did not return a nonce");
      }
      if (response.status === 503 && !payload?.message) {
        throw new Error("Unconfigured Google sign-in did not return a status message");
      }
      return response.status === 200 ? "nonce issued, no-store" : "configuration required, no-store";
    },
  },
  {
    path: "/api/stripe/create-payment-intent",
    label: "Live payment endpoint remains disabled",
    method: "POST",
    requestHeaders: { "content-type": "application/json" },
    body: "{}",
    expectedStatus: 404,
    validate: async (response) => {
      if (response.status !== 404) {
        throw new Error("A live payment endpoint is unexpectedly mounted");
      }
      return "no payment endpoint is exposed";
    },
  },
  {
    path: "/robots.txt",
    label: "Robots.txt",
    expected: "text/plain",
    validate: async (response) => {
      const body = await response.text();
      if (!body.toLowerCase().includes("sitemap")) {
        throw new Error("Robots.txt does not advertise the sitemap");
      }
      return "sitemap reference found";
    },
  },
  {
    path: "/sitemap.xml",
    label: "XML sitemap",
    expected: "xml",
    validate: async (response) => {
      const body = await response.text();
      if (!body.includes("<urlset") && !body.includes("<sitemapindex")) {
        throw new Error("Sitemap does not contain a valid XML sitemap root");
      }
      if (!body.includes("<loc>")) {
        throw new Error("Sitemap contains no location entries");
      }
      return "XML root and URL entries found";
    },
  },
];

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function fetchPreview(check) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(new URL(check.path, baseUrl), {
        method: check.method || "GET",
        body: check.body,
        redirect: "follow",
        signal: AbortSignal.timeout(45000),
        headers: {
          "user-agent": "sky-view-store-preview-smoke-check/1.0",
          ...(check.requestHeaders || {}),
        },
      });
      if ([502, 503, 504].includes(response.status) && attempt < 3) {
        lastError = new Error(`Temporary HTTP ${response.status}`);
        await response.body?.cancel();
        await wait(5000 * attempt);
        continue;
      }
      return response;
    } catch (error) {
      lastError = error;
      if (attempt === 3) break;
      await wait(5000 * attempt);
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

let failed = false;

for (const check of checks) {
  try {
    const response = await fetchPreview(check);
    if (
      check.expectedStatuses
        ? !check.expectedStatuses.includes(response.status)
        : check.expectedStatus != null
          ? response.status !== check.expectedStatus
          : !response.ok
    ) {
      throw new Error(`HTTP ${response.status}`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (check.expected && !contentType.toLowerCase().includes(check.expected)) {
      throw new Error(`Unexpected content type: ${contentType || "missing"}`);
    }

    const detail = check.validate ? await check.validate(response) : "";
    console.log(`PASS  ${check.label}: ${response.status}${detail ? ` (${detail})` : ""}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL  ${check.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failed) process.exitCode = 1;
else console.log(`Preview smoke checks passed: ${baseUrl}`);
