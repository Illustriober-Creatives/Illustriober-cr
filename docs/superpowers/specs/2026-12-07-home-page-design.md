# Home page: final design

Date: 2026-12-07. Replaces PR #80 and PR #81, which the owner did not want merged.

## Why

The owner has held two home page redesigns open for months without liking either. The request for this one:

- Say plainly which services we offer.
- Don't repeat content. Keep it to the point.
- Lead with the motto: **performance, scalability and very high security**. Secure applications are what the studio wants to be known for.
- Animate it with purpose, work well on mobile, and look unlike other studio sites.

The owner was away while this was built, so every call below was made by the agent. Each one is marked as a call.

## What was wrong with the current page and both PRs

The current home page has five sections that say the same thing in different words:
"How we help" (3 steps), a capability trio (3 cards), "A visible process" (4 steps), "Built with you" (3 promises), and a closing CTA.
None of them names a service, and the motto does not appear anywhere.

- PR #80 brought back the typewriter hero and added a line about performance and security, but kept the repeated sections.
- PR #81 turned the services into always-visible rows that link to a pre-filled enquiry. That idea is good and is kept here. It also kept every repeated section and the same cream-and-serif look.

Both kept the warm cream canvas, serif headlines, orange accent and ALL-CAPS labels over every heading. That combination is the most common look of generated sites right now, and it does not say "security engineering".

## Goals

1. A visitor can say what we build within five seconds of landing: websites, web apps and custom software, mobile apps, and security and performance work on existing systems.
2. The motto is visible and backed by evidence, not adjectives.
3. Each idea appears once on the page.
4. On a phone the page is one simple column with a clear "Start a project" action.

## Non-goals

- Rewriting the about, work or enquiry pages.
- New portfolio content. Concept projects stay labelled as concept builds (see `docs/public-site-design-system.md`).
- Dark mode for the marketing site.

## Anti-goals

- Invented numbers, clients, logos or testimonials.
- Fade-up animations on every section and hover effects on every card.
- A page that claims security while the site itself sends weak security headers.

## Approaches considered

1. **Merge one of the old PRs and edit it.** Least work, but it keeps the look the owner already turned down and the repeated sections. Rejected.
2. **Copy-only rewrite on the current layout.** Fixes the words but not the visual sameness or the structure. Rejected.
3. **New page structure and visual direction, reusing what worked.** Keeps the service rows linked to the enquiry form (from #81) and the concept gallery, and shows the motto as live evidence. **Chosen (agent's call).**

## The design

### The one memorable thing: the page checks itself

The hero carries a small panel, "This page, checked just now". On load it runs three real checks in the visitor's browser, one after another, each tied to a word of the motto:

| Motto | Check | Source |
|---|---|---|
| Performance | "Loaded in 0.4 s" | `performance.getEntriesByType("navigation")` |
| Scalability | "Pre-built page, served from cache" (plus the edge region when Vercel reports one) | static rendering of `/`; `x-vercel-id` and `x-vercel-cache` response headers |
| Security | "Encrypted connection · N security headers in place" | `location.protocol` and a same-origin `HEAD` request that reads the response headers |

Nothing in it is invented. If a check can't run (old browser, blocked request), its line says so instead of guessing.
This load sequence is the page's only animation that runs on its own. With reduced motion turned on, the results appear at once.

### Page order (each idea once)

```
[ nav ]
HERO (deep green)
  Secure, fast software that grows with you.      | This page, checked just now
  Short line: what we build + where we are.        |  ● Performance  Loaded in 0.38 s
  [Start a project]  See what we build             |  ● Scalability  Pre-built, cached
                                                   |  ● Security     HTTPS · 5 headers
SERVICES (light)
  What we build
  Websites ............................... →  (row links to /enquiry?service=…)
  Web apps & custom software ............. →
  Mobile apps ............................ →
  Security & performance fixes ........... →
THE STANDARD (light, three columns → stacked on mobile)
  Performance | Scalability | Security: what we actually do, 3 short bullets each
WORK (concept builds, 3 items, labelled)
HOW A PROJECT RUNS (one 4-step row: Scope, Design, Build, Launch & support)
CTA (one line + Start a project)
[ footer ]
```

Removed: "How we help", the capability trio, "Built with you" and the duplicate process copy.

### Visual system (agent's call)

- **Colour**: Pine `#0E2A22` for the hero and CTA fields, Forest `#1F4D3D` (existing brand green), Mist `#EEF2EF` (a cool off-white replacing cream), Ink `#14181A`, Signal `#F39314` (the existing logo orange, used only for the primary action and status dots).
- **Type**: Archivo, self-hosted as a variable font with a width axis. Headlines use a wide, heavy cut; body text uses the normal width. One family, two clearly different voices. Self-hosting through `next/font/local` keeps the build free of remote font fetches.
- **Labels**: sentence case. No ALL-CAPS labels over headings, and step numbers only where the content really is a sequence (the project steps).
- **Layout**: left-aligned throughout, 12-column grid on desktop, one column under 768 px. Service rows have a 56 px minimum height for touch.
- **Motion**: the hero check sequence; a small arrow shift on service rows on hover and focus; nothing else. Lenis smooth scrolling stays as it is.

### Services copy (agent's call)

1. **Websites**: company sites and online shops that load fast on a phone and are easy to find on search.
2. **Web apps & custom software**: client portals, dashboards, booking and payment systems, and internal tools built around how your team works.
3. **Mobile apps**: iOS and Android apps from one codebase, connected to the same secure backend.
4. **Security & performance fixes**: we review an existing site or app, close the security gaps, make it faster and get it ready for more users.

Each row links to `/enquiry?service=<id>`. The enquiry form reads the parameter if it supports one; otherwise the link still opens the form.

### The standard: what each motto word means in practice

Only practices the studio follows on its own platform:

- **Performance**: a speed budget set before design; images and code split so phones download only what they need; every release checked on a mid-range phone.
- **Scalability**: well-supported tools (Next.js, Node.js, PostgreSQL); pages pre-built and cached where possible; automated deploys that roll back when the health check fails.
- **Security**: encrypted connections and strict security headers; hashed passwords, short-lived sessions and role-based access; dependencies watched, and database backups taken before every deploy.

## Separate follow-ups

- **Security headers PR** (`fix/security-headers`): add `Strict-Transport-Security`, `Referrer-Policy` and `Permissions-Policy`, and drop the deprecated `X-XSS-Protection`. A Content Security Policy needs nonce work with Next.js, so it is left as a recommendation.
- **Services page**: align `/services` with the same four services. It was left out of this PR to keep the review small.

## Left to the builder

Exact spacing, the breakpoint tuning and the copy on the CTA band, within the rules above.
