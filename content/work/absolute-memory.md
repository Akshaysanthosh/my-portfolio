---
title: Absolute Memory
summary: A private, self-hosted memory for what you read, watch and hear. Ask it anything and every answer cites the exact passage or moment.
metric: Imports from 6 read-later apps · MCP server · runs in one container
year: 2026
status: Open source · RC
group: building
order: 2
role: Sole author
stack: [TypeScript, Next.js, React, Drizzle, PostgreSQL, pgvector, PGlite, Docker, FFmpeg]
links:
  - { label: absolutememory.app, href: "https://absolutememory.app" }
  - { label: GitHub, href: "https://github.com/Akshaysanthosh/absolute-memory" }
numbers:
  - { n: "6", l: "import sources: Pocket, Instapaper, Omnivore, Readwise Reader, Raindrop, bookmarks" }
  - { n: "1", l: "container for the Lite install, with embedded Postgres" }
  - { n: "0", l: "AI calls by default; bring any OpenAI-compatible or local model" }
---

## Why

Read-later apps are good at saving things and bad at giving them back. I wanted one place for articles, YouTube videos, podcasts, PDFs, screenshots and notes, where I can ask a question and get an answer I can check: a quote with a link to the paragraph, or a timestamp in the episode.

## How it works

Every item is split into **numbered passages**. Audio and video passages carry timestamps. Everything else points at passages: highlights, search, Ask, and the citations in every answer. That one decision is what makes answers checkable.

- A Next.js app and a background worker do the ingestion: readability for articles, yt-dlp and FFmpeg for video and audio, transcription, chunking and embeddings.
- **Lite** runs in a single container with embedded PGlite. **Standard** uses PostgreSQL with pgvector and optional S3 storage.
- AI is optional and off by default. It works with any OpenAI-compatible endpoint, or with Ollama or LM Studio for fully local use.
- Beyond the web app: an HTTP API, a CLI, a Chromium extension, and a stdio MCP server with six tools, so agents like Claude can search your library and cite it.

## Status and limits

Version 0.1.0 is a release candidate. A prebuilt image comes with the first tagged release. Spreadsheet cells are not searchable yet. Source-available under the PolyForm Noncommercial licence.
