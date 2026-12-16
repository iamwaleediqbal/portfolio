---
tags: [project, portfolio]
status: live
repo: https://github.com/iamwaleediqbal/portfolio
live: https://waleediqbal.vercel.app
stack: [Next.js, Tailwind v4, shadcn/ui, Vercel]
updated: 2026-12-17
---

# Portfolio Site

Static Next.js site on Vercel's free plan. No database, no runtime cost. Light and dark mode with a system default.

Shows [[agentscore]], [[clickmail]], [[polyact]], [[Anchorly]] and [[My Quran Companion]]. Back to [[Home]].

## Pages

Home, Projects (each with its own case study page), Experience, About, Contact.

## How the data gets in

```mermaid
flowchart LR
  runs["agentscore results<br/>committed runs"] -->|scripts/import-model-results.mjs| data["data/"]
  content["content/site.ts"] --> pages["app/ pages"]
  data --> pages
  github["GitHub API<br/>app/api/github"] --> pages
  pages -->|contact form| forms["Web3Forms"]
```

* The model results chart is built from real agentscore runs, not written by hand.
* Contact posts to Web3Forms, so there is no inbox credential in the deployment.

## State of the repo

* 22 commits. Latest (Dec 8, 2026): experience leads with current contract work, more Softaims detail.
* Dec 2, 2026: CV update and experience page matched to it.

## Related files in Portfolio/portfolio

`SETUP - read me first.md`, `DEPLOY.md`, `SHADCN-SETUP.md`, `run-all.sh`, `push.sh`
