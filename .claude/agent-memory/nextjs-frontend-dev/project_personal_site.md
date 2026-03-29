---
name: Personal website project context
description: Goals and design direction for this personal website project
type: project
---

This is a personal portfolio/landing page built with Next.js 14 App Router, TypeScript, and Tailwind CSS. Deployed on Railway via Nixpacks.

**Design system:** Dark-first (`#080808` background), lime-green accent (`#a3e635`), Geist Sans + Geist Mono, grain texture overlay via CSS `body::before`.

**Sections:** Nav (fixed, blurred), Hero (full-viewport), Projects (card grid), For Agents (LLM-optimised structured data block + JSON-LD), Footer.

**Why:** The "for agents" section is intentional — owner wants the site to be parseable by AI crawlers. Includes a `<script type="application/ld+json">` Person schema inline in the page component and references `/llms.txt` (placeholder, not yet created).

**How to apply:** All content is placeholder (`[Your Name]`, `@yourhandle`, etc.) — when the user asks to personalise, swap the `PERSON` and `PROJECTS` constants at the top of `app/page.tsx`. The page is a pure Server Component; avoid adding `"use client"` unless strictly needed.
