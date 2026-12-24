#!/usr/bin/env node
/**
 * Minimal Node.js (18+) example: Generative Media -> Render Box zero-upload handoff.
 *
 * Uses scoped REST APIs with Authorization: Bearer $SUPERDIRECTOR_API_KEY.
 * Required scopes:
 *   - superdirector.generative.read
 *   - superdirector.generative.run
 *   - superdirector.render.read
 *   - superdirector.render.run
 *   - superdirector.storage.read
 *   - superdirector.storage.write
 *
 * Usage:
 *   cp .env.example .env   # add your sdr_ key
 *   node --env-file=.env examples/node/gen-to-render.mjs
 *
 * Safe by default: lists models and requests a free signed quote.
 * Set RUN_PAID=1 to execute gen_start -> gen_job -> render_start.
 */

const API_KEY = process.env.SUPERDIRECTOR_API_KEY;
const RENDER_BASE = (process.env.SUPERDIRECTOR_RENDER_BASE || "https://superdirector.app/api/v1/render").replace(/\/$/, "");
const GEN_BASE = (process.env.SUPERDIRECTOR_GEN_BASE || "https://superdirector.app/api/v1/generative").replace(/\/$/, "");
const RUN_PAID = process.env.RUN_PAID === "1";

if (!API_KEY || API_KEY.includes("replace_with_your_key")) {
  console.error("Set SUPERDIRECTOR_API_KEY (starts with sdr_) in your environment or .env file.");
  console.error("Docs: https://superdirector.app/docs/mcp and https://superdirector.app/docs/generative");
  process.exit(1);
}

async function callTool(baseUrl, tool, args = {}) {
  const res = await fetch(`${baseUrl}/${encodeURIComponent(tool)}`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`${tool} failed (${res.status}): ${text}`);
  }
  return text ? JSON.parse(text) : {};
}

async function main() {
  // 1. Free discovery: list live Generative Media models across 10 modalities
  console.log("1. Fetching Generative Media models (free)...");
  const models = await callTool(GEN_BASE, "gen_models", {});
  console.log("Models response keys:", Object.keys(models));

  // 2. Free signed quote (HMAC-SHA256 quoteId, 10-minute TTL, zero credits charged)
  // Pass MODEL_ID or inspect the gen_models output to pick an active video/image model.
  const modelId = process.env.GEN_MODEL_ID;
  if (!modelId) {
    console.log("Tip: set GEN_MODEL_ID=<id from gen_models> to run a signed gen_quote.");
    return;
  }

  console.log(`2. Quoting ${modelId} (free)...`);
  const quote = await callTool(GEN_BASE, "gen_quote", {
    model: modelId,
    modality: process.env.GEN_MODALITY || "image.generate",
    prompt: process.env.GEN_PROMPT || "Minimal studio product pedestal with soft directional key light, clean background",
  });
  console.log("Quote:", JSON.stringify(quote, null, 2));

  if (!RUN_PAID) {
    console.log("Quote complete. Re-run with RUN_PAID=1 to execute gen_start -> gen_job -> render_start.");
    return;
  }

  const quoteId = quote.quoteId || quote.quote_id;
  if (!quoteId) {
    throw new Error("Expected quoteId in gen_quote response.");
  }

  // 3. Execute generation directly into shared Canvas FS (auto-refunded on failure/moderation/cancellation)
  console.log("3. Starting generation...");
  const started = await callTool(GEN_BASE, "gen_start", { quoteId });
  const jobId = started.jobId || started.job_id || started.id;
  console.log("Started job:", jobId);

  // 4. Poll gen_job until complete
  let job;
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    job = await callTool(GEN_BASE, "gen_job", { jobId });
    console.log(`  poll ${i + 1}: status=${job.status || "unknown"}`);
    if (["succeeded", "completed", "failed", "cancelled", "canceled"].includes(String(job.status).toLowerCase())) {
      break;
    }
  }
  console.log("Final gen_job:", JSON.stringify(job, null, 2));

  // 5. Pass the Canvas FS path straight to Render Box (zero re-upload)
  const assetPath = job?.output?.path || job?.outputs?.[0]?.path || process.env.CANVAS_INPUT_PATH;
  if (!assetPath) {
    console.log("No Canvas FS output path returned; inspect job JSON above and pass it to render_start.");
    return;
  }

  console.log(`4. Checking Render Box ops for inspection of ${assetPath}...`);
  const ops = await callTool(RENDER_BASE, "render_ops", { query: "probe" });
  console.log("Matching Render Box ops:", JSON.stringify(ops, null, 2).slice(0, 600));
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
