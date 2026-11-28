const baseUrl = (process.env.SMOKE_BASE_URL || "https://sky-view-store-preview.onrender.com").replace(/\/$/, "");

const checks = [
  { path: "/", label: "Storefront homepage", expected: "text/html" },
  { path: "/api/health", label: "Health endpoint", expected: "application/json" },
];

let failed = false;

for (const check of checks) {
  try {
    const response = await fetch(new URL(check.path, baseUrl), {
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: { "user-agent": "sky-view-store-preview-smoke-check/1.0" },
    });
    const contentType = response.headers.get("content-type") || "";
    let detail = "";
    if (check.path === "/api/health" && response.ok) {
      const payload = await response.json();
      if (payload?.status !== "ok") {
        throw new Error("Health response did not contain status=ok");
      }
      detail = " (status=ok)";
    } else if (check.path === "/" && response.ok) {
      const html = await response.text();
      if (!html.toLowerCase().includes("sky view")) {
        throw new Error("Homepage response did not contain the Sky View brand");
      }
      detail = " (brand marker found)";
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    if (!contentType.includes(check.expected)) {
      throw new Error(`Unexpected content type: ${contentType || "missing"}`);
    }
    console.log(`PASS  ${check.label}: ${response.status}${detail}`);
  } catch (error) {
    failed = true;
    console.error(`FAIL  ${check.label}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failed) process.exitCode = 1;
else console.log(`Preview smoke checks passed: ${baseUrl}`);
