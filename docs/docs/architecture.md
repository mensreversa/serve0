---
sidebar_position: 3
---

# Architecture

Serve0 is built on top of modern edge-ready primitives.

## The Edge Runtime
Serve0 is designed to run in V8 isolates, making it compatible with Cloudflare Workers, Deno, and Node.js.

## The Router
A radix-trie based router matches incoming requests to handlers with O(1) complexity.

## The Proxy
Serve0 acts as a programmable reverse proxy, allowing you to intercept and modify requests/responses on the fly.
