# Superdirector MCP Starter

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![MCP Catalog](https://img.shields.io/badge/MCP-147%20tools%20%C2%B7%205%20layers-111827.svg)](https://superdirector.app/docs/mcp)
[![Auth](https://img.shields.io/badge/Auth-OAuth%202.0%20DCR%20%2B%20PKCE%20S256-0f766e.svg)](https://superdirector.app/docs/mcp)

Connect **Claude Code**, **Claude Desktop**, **ChatGPT**, **Codex**, **Cursor**, **Windsurf**, or Node/Python CI scripts to Superdirector's unified MCP endpoint (`147 tools · 5 layers · OAuth 2.0`, including REST-only `canvas_list`) and scoped REST APIs — zero secrets committed.

- **MCP Setup & Full Tool Index (human guide):** [https://superdirector.app/docs/mcp](https://superdirector.app/docs/mcp)
- **Generative Media API & Docs:** [https://superdirector.app/docs/generative](https://superdirector.app/docs/generative)
- **Cloud Render Box (286 ops / 89 families):** [https://superdirector.app/render](https://superdirector.app/render)
- **Facts, Capabilities & Official Pricing:** [https://superdirector.app/facts](https://superdirector.app/facts)
- **Open-Source Render Engine (Apache 2.0):** [enlightenanimation/render-box](https://github.com/enlightenanimation/render-box)

> **Browser note:** `https://superdirector.app/mcp` is the **Streamable HTTP MCP protocol endpoint** (OAuth 2.0 + DCR + PKCE `S256`). Opening it directly in a web browser returns HTTP `401` by design. Use [https://superdirector.app/docs/mcp](https://superdirector.app/docs/mcp) for setup instructions and documentation.

---

## Quick Connect (Zero Code, OAuth 2.0)

All MCP clients connect to the same unified Streamable HTTP endpoint:

```text
https://superdirector.app/mcp
```

Discovery metadata:
- RFC 9728 Protected Resource Metadata: `https://superdirector.app/.well-known/oauth-protected-resource/mcp`
- OAuth Authorization Server Metadata: `https://superdirector.app/.well-known/oauth-authorization-server`
- OAuth Scopes: `superdirector.canvases.all`, `superdirector.account.read`, `superdirector.profiles.read` (includes `render.read`, `generative.read`, `storage.read`), `superdirector.analysis.write` (includes `render.run`, `generative.run`, `storage.write`)

### Claude Code

```bash
claude mcp add --transport http superdirector https://superdirector.app/mcp
```

Complete the browser OAuth sign-in when prompted.

### Claude Desktop

Open **Settings → Connectors → Add custom connector**, paste the Streamable HTTP endpoint `https://superdirector.app/mcp`, and complete the browser OAuth sign-in.

*(Reference directory edition: `https://superdirector.app/mcp/directory/claude` — 79 tools.)*

### ChatGPT

Open **Settings → Connectors → Create** (developer mode / MCP connectors), enter `https://superdirector.app/mcp` as the MCP server URL, choose OAuth authentication, and sign in via the browser flow.

*(Reference directory edition: `https://superdirector.app/mcp/directory/chatgpt` — 94 tools.)*

### Codex (`~/.codex/config.toml`)

Copy [`configs/codex.toml`](configs/codex.toml) into `~/.codex/config.toml`:

```toml
[mcp_servers.superdirector]
url = "https://superdirector.app/mcp"
```

### Cursor & Windsurf

Copy [`configs/mcp.json`](configs/mcp.json) into your client's MCP configuration (for example `.cursor/mcp.json` or `~/.codeium/windsurf/mcp_config.json`):

```json
{
  "mcpServers": {
    "superdirector": {
      "type": "http",
      "url": "https://superdirector.app/mcp"
    }
  }
}
```

Reload the window and finish the browser OAuth sign-in. Full step-by-step client instructions live at [https://superdirector.app/docs/mcp](https://superdirector.app/docs/mcp).

---

## 5 Layers on One MCP Server (147 Tools)

| Layer | Tools | What It Covers |
| --- | ---: | --- |
| Social insights | 15 | Tracked Instagram, TikTok, YouTube, and X accounts, standout posts, hooks, transcripts, Brand DNA |
| Render Box | 16 | `render_ops`, `render_recipes`, `render_recipe`, `render_quote`, `render_start`, `render_job`, `render_look`, `render_cancel`, sessions, Canvas FS, plus REST-only `canvas_list` |
| Knowledge Index | 55 | 22 named tools (`knowledge_brief`, `render_docs`, `render_routes`, `render_plan`, project context, memory, characters, open asset library) + 33 `world_*` immutable versioned scene-world tools |
| Generative Media | 7 | `gen_models`, `gen_quote`, `gen_start`, `gen_job`, `gen_cancel`, `gen_voices`, `gen_voice_delete` |
| Automations | 54 | Canvas routines, scheduling, scripts, carousels, finished videos, posting line, post results |

Catalog version: `2026.12.18.run11.v2` · **286 Render Box operations** across **89 families**, **over 190 skills** (193 on 2026-12-23), **1,724 cataloged methods** · **10 Generative Media modalities** across **11 live models** (`gen-rates-2027-v1`, starting at 0.5 credits, HMAC-SHA256 `quoteId` with 10-minute TTL, 100% auto-refund on failure, moderation, or cancellation).

---

## 5 Starter Recipes (Copy-Paste Prompts)

### 1. Outlier Social Research
```text
Find outlier posts from my tracked Instagram and TikTok competitors, inspect the transcripts and hook structure, and summarize the top 5 repeatable patterns for my brand.
```
**Expected tool flow:** `start_program` → `get_program_run` → `read_source_evidence`

### 2. Free Skill & Operation Lookup
```text
Search Superdirector Render Box skills for product-UI animation and FFmpeg captioning, then list matching operations with their parameters.
```
**Expected tool flow:** `render_docs` → `render_ops` *(both free reads with a verified account)*

### 3. Deterministic 1080p Render + Frame Inspection
```text
Quote a 1080x1920 FFmpeg cut and caption pass on our clip, start it after I confirm the credits, poll until done, and visually inspect contact-sheet frames and loudness.
```
**Expected tool flow:** `render_quote` → `render_start` → `render_job` → `render_look`

### 4. Generative Clip / SFX → Render Box Zero-Upload Handoff
```text
List live video and SFX models, get a signed credit quote for a 5-second product scene and matching sound effect, run them after I confirm, and pass the Canvas FS output straight into Render Box to composite captions.
```
**Expected tool flow:** `gen_models` → `gen_quote` → `gen_start` → `gen_job` → `render_start`

### 5. Script, Carousel Draft & Posting Queue Check
```text
Prepare a brand-voice Instagram carousel and three link-free X posts, quote the run, and inspect what is lined up on the posting schedule.
```
**Expected tool flow:** `prepare_module` → `quote_module_run` → `get_posting_line`

---

## Minimal REST Examples (Scoped `sdr_` Key)

For headless scripts and CI, create a scoped `sdr_` API key in Superdirector Settings and store it in your environment (never commit real keys). See [`.env.example`](.env.example).

Required REST scopes:
- Cloud Render Box (`https://superdirector.app/api/v1/render`): `superdirector.render.read`, `superdirector.render.run`, `superdirector.storage.read`, `superdirector.storage.write`
- Generative Media (`https://superdirector.app/api/v1/generative`): `superdirector.generative.read`, `superdirector.generative.run`, `superdirector.storage.read`, `superdirector.storage.write`

### `curl` — Free Op Discovery

```bash
curl -sS -X POST "https://superdirector.app/api/v1/render/render_ops" \
  -H "Authorization: Bearer ${SUPERDIRECTOR_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{"query":"blender"}'
```

### `curl` — Free Generative Model Discovery

```bash
curl -sS -X POST "https://superdirector.app/api/v1/generative/gen_models" \
  -H "Authorization: Bearer ${SUPERDIRECTOR_API_KEY}" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Node.js (18+) — Generative Media → Render Box Handoff

```bash
cp .env.example .env
# Edit .env and add your scoped sdr_ key
node --env-file=.env examples/node/gen-to-render.mjs
```

See [`examples/node/gen-to-render.mjs`](examples/node/gen-to-render.mjs). By default it runs free `gen_models` and optional `gen_quote`; pass `RUN_PAID=1` to run `gen_start` → `gen_job` → `render_ops`.

### Python (3.10+, standard library) — Render Box Discovery

```bash
export SUPERDIRECTOR_API_KEY="sdr_..."
python3 examples/python/render_ops.py --query blender --docs ffmpeg
```

See [`examples/python/render_ops.py`](examples/python/render_ops.py).

---

## Architecture

```mermaid
flowchart LR
  A["AI Client<br/>(Claude, ChatGPT, Codex, Cursor)"] -->|Streamable HTTP + OAuth 2.0| M["https://superdirector.app/mcp<br/>(147 tools · 5 layers)"]
  B["CI / Node / Python Scripts"] -->|Bearer sdr_ API key| R["/api/v1/render & /api/v1/generative"]
  M --> FS["Shared Canvas FS<br/>(zero-upload asset paths)"]
  R --> FS
  FS --> RB["Cloud Render Box<br/>286 ops · 16 vCPU · over 190 skills"]
  FS --> GM["Generative Media<br/>10 modalities · 11 models · signed quotes"]
  RB --> OUT["SHA-256 Verified Outputs<br/>+ render_look frames + ffprobe"]
  GM --> OUT
```

Prefer local self-hosting for the deterministic engine? Run the Apache 2.0 engine directly with:

```bash
uvx render-box-engine serve
```

Repository: [enlightenanimation/render-box](https://github.com/enlightenanimation/render-box) · Benchmarks: [enlightenanimation/render-box-benchmarks](https://github.com/enlightenanimation/render-box-benchmarks)

---

## Plans & Limits

| Plan | Monthly Price | Annual Billing (20% off) | Credits / Month | Cloud Render Min / Day | Key Highlights |
| --- | --- | --- | ---: | ---: | --- |
| **Free account** | `$0` | `$0` | `20` one-time (MCP starter) | — | Verified free accounts receive a separate one-time 20-credit MCP starter (no card required), `render_docs`, `render_ops`, and quotes |
| **Starter** | `$29/mo` | `$23/mo` (`$276/yr`) | `300` | `60` | 7-day free trial with a card (separate from the free MCP starter); research, scripts, storyboards, Generative Media, Cloud Render Box (where your connected AI animates, edits, and renders videos), and MCP access |
| **Growth** | `$199/mo` | `$159/mo` (`$1,908/yr`) | `2,000` | `240` | Everything in Starter plus 2 AI-run accounts (2 Canvases, up to 2 own accounts each), recurring workflows, and scheduled publishing across 4 platforms (20 formats): videos on Instagram, TikTok, YouTube and X, photos on Instagram, TikTok and X, and text posts on X |
| **Extra account (Growth add-on)** | `+$99/mo` | — | `+1,000` | — | Recurring add-on on the same subscription |

*Managed service is a separate offer (`$1,500–$20,000` prepaid cycle budget; 25% fee included, capped at `$5,000/cycle`) — see [https://superdirector.app/pricing](https://superdirector.app/pricing) and [https://superdirector.app/facts](https://superdirector.app/facts).*

---

## Repository Contents

```text
.
├── .env.example                 # Scoped key placeholder template
├── configs/
│   ├── codex.toml               # Codex (~/.codex/config.toml) snippet
│   └── mcp.json                 # Cursor / Windsurf MCP server JSON
├── examples/
│   ├── node/gen-to-render.mjs   # Node 18+ REST example (gen_models -> gen_quote -> render)
│   └── python/render_ops.py     # Python 3.10+ REST discovery example
├── LICENSE                      # Apache-2.0
└── README.md
```

## Links

- [MCP Setup & Tool Catalog](https://superdirector.app/docs/mcp)
- [Generative Media Docs](https://superdirector.app/docs/generative)
- [Cloud Render Box](https://superdirector.app/render)
- [Render Box vs Remotion](https://superdirector.app/render/vs-remotion)
- [Official Facts & Pricing](https://superdirector.app/facts)
- [Pricing Page](https://superdirector.app/pricing)
- [AI Discovery Index (`llms.txt`)](https://superdirector.app/llms.txt)
- [Open-Source Render Box Engine](https://github.com/enlightenanimation/render-box)
- [Render Box Benchmarks](https://github.com/enlightenanimation/render-box-benchmarks)
- Support: `support@superdirector.app` · Privacy: [https://superdirector.app/privacy](https://superdirector.app/privacy) · Terms: [https://superdirector.app/terms](https://superdirector.app/terms)

## License

Licensed under the [Apache License 2.0](LICENSE).
