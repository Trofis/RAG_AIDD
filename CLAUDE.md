# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

RAG_AIDD — a Nuxt 4 + Vue 3 application. Early-stage project built from the Nuxt minimal starter.

## Commands

Package manager is **Bun**.

- `bun install` — install dependencies
- `bun run dev` — start dev server on http://localhost:3000
- `bun run build` — production build
- `bun run preview` — preview production build locally
- `bun run generate` — static site generation

No test runner or linter is configured yet.

## Architecture

- **Framework:** Nuxt 4 with Vue 3, TypeScript strict mode, ES modules
- **Entry point:** `app/app.vue` (root component)
- **Config:** `nuxt.config.ts` (devtools enabled, compatibilityDate `2025-07-15`)
- **Nuxt 4 conventions apply:** auto-imports for components (`app/components/`), composables (`app/composables/`), utils (`app/utils/`), and server routes (`server/routes/`)
- **Path aliases:** `~`/`@` → `app/`, `~~`/`@@` → project root, `#shared` → `shared/`, `#server` → `server/`

## MCP Tools

When working on **UI components or Nuxt UI** topics, use the `nuxt-ui-remote` MCP connection (e.g. `mcp__nuxt-ui-remote__get-component`, `mcp__nuxt-ui-remote__get-documentation-page`, `mcp__nuxt-ui-remote__list-components`, etc.).

When working on **pure Nuxt framework** topics (routing, configuration, modules, composables, server engine, etc.), use the `nuxt-remote` MCP connection.

Always prefer these MCP tools over guessing — they provide up-to-date documentation and examples directly.
