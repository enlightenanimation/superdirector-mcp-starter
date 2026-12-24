#!/usr/bin/env python3
"""Minimal Python (3.10+, stdlib-only) example for Superdirector Cloud Render Box.

Calls free discovery endpoints (render_ops, render_docs) using a scoped sdr_ API key
from SUPERDIRECTOR_API_KEY.

Required scopes:
  - superdirector.render.read

Usage:
  export SUPERDIRECTOR_API_KEY="sdr_..."
  python3 examples/python/render_ops.py --query blender
  python3 examples/python/render_ops.py --docs ffmpeg
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request


DEFAULT_RENDER_BASE = "https://superdirector.app/api/v1/render"


def call_render_tool(base_url: str, api_key: str, tool: str, payload: dict) -> dict:
    url = f"{base_url.rstrip('/')}/{tool}"
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        method="POST",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read().decode("utf-8")
            return json.loads(body) if body else {}
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"{tool} returned HTTP {exc.code}: {detail}") from exc


def main() -> int:
    parser = argparse.ArgumentParser(description="Query Superdirector Cloud Render Box operations and skills (free).")
    parser.add_argument("--query", default="blender", help="Keyword to search render_ops (default: blender).")
    parser.add_argument("--docs", default="", help="Optional skill/topic query for render_docs.")
    parser.add_argument(
        "--base-url",
        default=os.environ.get("SUPERDIRECTOR_RENDER_BASE", DEFAULT_RENDER_BASE),
        help=f"Render REST API base URL (default: {DEFAULT_RENDER_BASE}).",
    )
    args = parser.parse_args()

    api_key = os.environ.get("SUPERDIRECTOR_API_KEY", "").strip()
    if not api_key or "replace_with_your_key" in api_key:
        print(
            "Error: set SUPERDIRECTOR_API_KEY (starts with sdr_).\n"
            "Setup docs: https://superdirector.app/docs/mcp\n"
            "Render Box: https://superdirector.app/render",
            file=sys.stderr,
        )
        return 1

    print(f"Querying render_ops for {args.query!r}...")
    ops = call_render_tool(args.base_url, api_key, "render_ops", {"query": args.query})
    print(json.dumps(ops, indent=2)[:4000])

    if args.docs:
        print(f"\nQuerying render_docs for {args.docs!r}...")
        docs = call_render_tool(args.base_url, api_key, "render_docs", {"query": args.docs})
        print(json.dumps(docs, indent=2)[:4000])

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
