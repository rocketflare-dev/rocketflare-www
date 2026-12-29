# Rocketflare product screenshots

## The kit frames (current pass)

Every kit frame below, `settings-mcp`, `analytics` and `analytics-explore` included, was retaken on 2026-11-25 from a **fresh, clean demo stack** in the kit's new default look (the warm palette, the dark sidebar, the Home dashboard, run pages, grouped search and provenance on answers).

- Kit commit: `465a2e16` (branch `feat/default-design-guard`), checked out clean in a throw-away worktree, plus the **analytics plugin 3.14.0** (`pnpm plugin add analytics --apply`, then its generated migration)
- Stack: a new Postgres 17 + pgvector container with nothing in it, `pnpm db:migrate`, `pnpm seed --demo` (it re-dates the demo's runs to the last 14 days and refreshes the analytics fact tables), then `pnpm dev` on Vite http://localhost:3600 and wrangler http://localhost:3601 with `APP_URL=http://localhost:3600` and `FEATURES_ENABLED=mcp`. Models: Anthropic `claude-haiku-5-5` as the platform chat key, Workers AI for embeddings and reranking
- Signed in as Olivia Bennett, owner of "Acme Logistics" (`/login?as=owner@example.test`, dev-only auto login); `admin-tenants` and `feature-flags` as the **global admin** (`/login?as=admin@rocketflare.local`), who belongs to no organisation in a clean seed — hence the short Platform sidebar and "No organisation" in those two frames
- Files: `<stem>.<light|dark>.png`, PNG, viewport only (not full page)
- Desktop: 1440×900 @2 → 2880×1800 px. Mobile (`m-*`): 390×844 @3, mobile + touch emulation → 1170×2532 px
- Tool: headless Chrome driven over CDP with a throw-away profile (`Emulation.setDeviceMetricsOverride` with `deviceScaleFactor` 2, or 3 and `mobile: true` plus `Emulation.setTouchEmulationEnabled` for `m-*`). Before each shot: `document.fonts.ready`, no `.loading-spinner`/`.skeleton`/`.loading` left, then the hide-chrome step below. `capture.sh` (the chrome-devtools CLI daemon) does the same job
- **No DOM retouching** beyond the hide-chrome step
- **Written through the UI for this pass, nothing else**, in this order:
  1. Search → **Re-index now**: the demo seed embeds its documents with deterministic vectors, so a fresh stack with Workers AI says "4 documents were indexed with a different model…" until they are re-indexed
  2. A `research-topic` run (`17f8db49`) asking what a new carrier must provide before its first EU shipment, which customs documents travel with the load and who signs off each step — `agents-run`
  3. A `summarize-text` run (`343db00e`) over a November returns review, *Index the result* ticked, left parked on its "Index this summary?" decision — `agents-approval`. Answering it settles the run and the frame cannot be retaken from it
  4. One chat question, "How often does each truck need a safety inspection, and what happens if one is missed?" (thread `4b0f03a6`) — `chat`, `m-chat`. The demo's two seeded threads have no sourced answer
  5. Settings → MCP → **Allow MCP clients** switched on — `settings-mcp`
  6. As the global admin, Knowledge facts → Per-organisation overrides: Acme Logistics and Northwind Freight **forced on** — `feature-flags`

## Retaking a frame

1. Run the kit from a clean demo seed (`bash packages/kit-tools/bin/bootstrap.sh` from 1.0, `bash scripts/bootstrap.sh` on a 0.x checkout, or the steps under "Stack" above) with the analytics plugin added and `FEATURES_ENABLED=mcp`, and sign in as the account above. Repeat the six UI steps above — the seed has none of them. From 1.0, `pnpm dev` is one server on one port (`DEV_PORT`, default 3000; set `APP_URL` to match): the Vite + wrangler port pair under "Stack" describes the 0.x stack those frames were taken on
2. `. capture.sh`, then `nav <route>` from the table, `waitfor "<text>"` for the text the row lists, and `both <stem>` — light, then dark, hiding the dev-only chrome before each shot.
3. Copy the pair here, update the row and the kit commit above, and look at the frame in both themes on the page that uses it (`/tour/`, `/guide/use-cases/`, the use-case pages).

Theme flip (persisted by the app in `localStorage.theme`; done by clicking the app's own toggle so its icon stays in sync, with a manual fallback):

```js
() => { const want = 'rocketflare-dark' /* or 'rocketflare-light' */;
  if (document.documentElement.dataset.theme !== want) {
    const b = document.querySelector('button[aria-label^="Switch to"]');
    if (b) b.click();
    else { localStorage.setItem('theme', want); document.documentElement.dataset.theme = want }
  }
  return document.documentElement.dataset.theme }
```
then wait ~600 ms. drizzle-cube surfaces (`analytics`, `analytics-explore`) mirror the theme into a `dark` class: for `analytics` the dark frame was taken after flipping and re-navigating to the page; for `analytics-explore` the live flip re-themed the chart (verified `classList.contains('dark') === true`).

Hide dev-only chrome (run after the page's data rendered, right before each screenshot):

```js
() => { const hide = el => { if (el) el.style.display = 'none' };
  document.querySelectorAll('div[role="status"].alert-warning, .tsqd-parent-container, .tsqd-open-btn-container, #react-query-devtools, vite-error-overlay, .toast, [title^="Dev environment"], [title^="Staging environment"], #dev-design-panel').forEach(hide);
  document.querySelectorAll('button').forEach(b => { if (/tanstack/i.test(b.getAttribute('aria-label') || '')) hide(b) });
  return 'hidden' }
```
(covers `ConnectionBanner`, the TanStack Query devtools button, the Vite error overlay, toasts, and the `DEV` environment badge in the header — the badge is a real feature, hidden for marketing frames; drop the `[title^="Dev environment"]` selector from `HIDE_JS` in `capture.sh` to show it.)

Wait strategy: poll `document.body.innerText.includes('<text>')` once a second (e.g. "Agent runs", "Pending invitations", "Readiness", "Organisation Overview"), then 2–7 s extra for TanStack / charts.

## Shots

| Stem | Route | State | Viewport | Used by |
|---|---|---|---|---|
| `login` | `/login` | signed out: the Example SSO (development only) work-email field and button, the magic-link form, and the Dev quick login panel with Owner, Admin, Member and Global admin; the rocket illustration on the right | 1440×900 @2 | tour `#sign-in` |
| `home` | `/` | Home: "Good evening, Olivia", the Ask anything box with three suggested prompts, Agent runs (23 runs in 14 days · 82% succeeded · 3 failed — the seed's 21 plus this pass's two, the parked one in progress) as a stacked daily bar chart over the latest runs, Knowledge (5 documents · 1 indexing) beside it, the Team card starting below | 1440×900 @2 | tour `#home`, get-started |
| `people` | `/settings?tab=people` | Members, 8 people with role selects, groups, joined and last sign-in; Pending invitations below with the seed's one invitation (`invited@example.test`) | 1440×900 @2 | tour `#people`, landing, who-is-it-for, internal-tool |
| `groups` | `/settings?tab=groups` | Settings → Groups with the Finance **Members dialog open** (click the first `Members` button): 5 people not in the group on the left, the 3 in it on the right; the Department group type behind the overlay | 1440×900 @2 | tour `#groups` |
| `settings-ai` | `/settings?tab=ai` | Readiness, four cards all Ready: Chat = Anthropic · claude-haiku-5-5 · platform default; Embeddings = Workers AI · bge-m3 · platform default; Decisions = Anthropic · claude-haiku-5-5 · chat model fallback, uncalibrated; Reranking = Workers AI · bge-reranker-base · platform default. Chat providers empty below | 1440×900 @2 | tour `#ai-settings` |
| `chat` | `/chat/4b0f03a6-…` | 3 conversations in the list (this pass's question and the seed's two), the thread open: the question, the answer on inspection intervals and missed inspections from the Fleet maintenance schedule, **3 sources** (Q3 warehouse safety audit, Fleet maintenance schedule, Customs paperwork: EU shipments) and thumbs, the composer below | 1440×900 @2 | tour `#chat` |
| `agents-run` | `/agents/runs/17f8db49-…` | Research a topic, **Succeeded**, 17 s, run for this pass: the question, the timeline (Searching the knowledge base · 3 turns, 2 documents consulted · 3 model calls · 4 tools; Answer and Sources artifacts; Writing the answer · 2 citations), and the Output tab opening on the answer: the two documents it drew on, then Gate 1 (licences) and Gate 2 (insurance) of the six onboarding gates | 1440×900 @2 | tour `#agents`, landing |
| `agents-research` | `/agents/runs/9be4d5cc-…` | Research a topic (seeded, Succeeded, 52 s), **scrolled to the bottom**: the timeline (Searching the knowledge base · 3 turns, 1 document consulted; Writing the answer · 1 citation), the Markdown answer listing the five documents an EU shipment needs and who signs each, then **Source 1 · Customs paperwork: EU shipments · Text · 8 passages** and "Read 1 document in 3 model turns" | 1440×900 @2 | tour `#research`, who-is-it-for, customer-portal |
| `agents-approval` | `/agents/runs/343db00e-…` | Summarize text **Awaiting input** (run for this pass, left parked): the "Index this summary?" panel above everything (Index it / Cancel the run, "expires in 7 days"), Ran 3s · Waited, the input (the November returns review, bullets, Index Yes), the timeline ending on "Asked for a decision" and "Waiting for an answer" with the note box, the Output tab reading "No answer yet"; the Agents nav item carries a badge of 1 | 1440×900 @2 | tour `#approval`, who-is-it-for |
| `documents` | `/documents` | Retaken 2026-12-28 with `search`, on the same data: “inspection” typed in the list’s search, 90 documents. The notice about search context was removed from the page first | 1440×900 @2 | tour `#knowledge`, customer-portal, email-and-files, guide knowledge |
| `search` | `/search?q=Mill+Wharf+boiler` | Retaken 2026-12-28 on kit 1.25.0, from a made-up property company of 350 documents, shown as Acme Property: six documents, the kind tabs, and the direct answer about Mill Wharf on the right | 1440×900 @2 | tour `#search`, guide knowledge |
| `fact-change` | `/knowledge/entities/<type>/<id>?fact=monthly_fee_gbp` | The same data: Mill Wharf’s facts, **Change** pressed on the monthly fee and 2,900 typed, not saved | 1440×900 @2 | guide knowledge |
| `analytics` | `/analytics/5a61ec4c-…` (Organisation Overview, default template) | KPI strip (Members 8 / Owners 1 / Admins 2 / Active Users 8), Sign-ups Over Time line, Members by Role proportion bar, Daily Activity starting below the fold | 1440×900 @2 | tour `#analytics`, who-is-it-for, analytics-product |
| `analytics-explore` | `/analytics/explore` | Query built through the panel: metric Events (`ActivityEvents.count`), breakdown Event Type (`ActivityEvents.type`), chart type switched to Bar Chart on the Chart tab, then the panel back on Query (13 rows) | 1440×900 @2 | tour `#analytics` (second frame), analytics-product |
| `usage` | `/settings?tab=usage` | AI usage, 30 days (26 Oct – 25 Nov): 32 calls, 97,020 in / 11,449 out, $0.0118 estimated; eight rows — anthropic claude-haiku-5-5 for agent:research-topic, agent:summarize-text and chat; workers_ai bge-m3 knowledge.embeddings, bge-reranker-base knowledge.rerank, and the seed's glm-4.7-flash rows | 1440×900 @2 | tour `#usage` |
| `settings-mcp` | `/settings?tab=mcp` | Settings → MCP with Allow MCP clients on: the server URL `http://localhost:3600/mcp/t/acme` with Copy, and the Connect a client card for Claude, Claude Code and ChatGPT | 1440×900 @2 | tour `#mcp` |
| `admin-tenants` | `/admin/tenants` | Admin → Organisations, 3 total: Acme Logistics (8 members), Northwind Freight and Bluebird Clinics (1 each, never active) | 1440×900 @2 | tour `#admin` |
| `feature-flags` | `/admin/feature-flags` | Admin → Feature flags at the top of the page: Knowledge facts (`knowledge-facts`) **Off** with its **Per-organisation overrides (2) expanded** — Acme Logistics and Northwind Freight forced on — and Contextual search below | 1440×900 @2 | tour `#feature-flags`, internal-tool |
| `m-home` | `/` | mobile Home: greeting, Ask anything with its three prompts, Agent runs (23 runs, the parked one in progress) and the chart | 390×844 @3 | tour, `#on-a-phone` |
| `m-chat` | `/chat/4b0f03a6-…` | mobile chat thread as it opens (scrolled to the end): the end of the answer, **3 sources**, thumbs, the composer; the card runs to the bottom of the viewport | 390×844 @3 | tour, `#on-a-phone` |
| `m-agents` | `/agents` | mobile Agents: "1 waiting on you" and All runs, the Last 30 days list stacked one agent per row (name, status badge, last run, Run) — no longer cut off | 390×844 @3 | unused |

Every stop with a frame now has one; the tour's CLI stop is text only by choice (it is a terminal, and `Terminal.astro` renders that better than a screenshot would).

## Business app captures (2026-12-24, used by `/guide/`)

- Kit 1.15.0 (`2d558a295`), a fresh clone: `bootstrap.sh --offline --no-demo --no-dev --no-open`, then
  `pnpm examples add example-hr example-sales example-agents --apply`, `pnpm db:generate`, `pnpm db:migrate`,
  `pnpm seed --demo`, `pnpm dev` on `DEV_PORT=3700`. No AI provider: the sales agents score by rule
- Signed in as Olivia Bennett (`/login?as=owner@example.test`), 1440×900 @2, headless Chrome, the hide-chrome step above and
  no other retouching. Theme set in `localStorage.theme` before load
- Before `lead` and `lead-follow-up`: open Priya Natarajan's lead and press **Qualify lead**, once

| Stem | Route | State | Used by |
|---|---|---|---|
| `leads` | `/example-sales` | The board: 12 seeded leads, the funnel strip | business-apps |
| `lead` | `/example-sales/<Priya Natarajan>` | Qualified, score 90, two lines of activity | your-data |
| `lead-follow-up` | `/agents/runs/<id>` | Follow up a qualified lead, **Awaiting input**: "Call this lead?" | events-and-automation |
| `settings-domains` | `/settings?tab=domains` | Overview: data flows, example-sales → example-hr | domains |

### Integrations captures (same app, same day)

The services (Kestrel CRM, Portside Calendar, Tally Accounts, Dispatch Chat, Quayside Helpdesk) are fictional fakes answered
inside the local app, and the assistant's replies come from a scripted local model. No real account or key was used. To retake
them, write stand-in vendors again: they aren't in the kit. In `integrations` and `webhook-updates` the address to give the
service was changed from `http://localhost:3700` to `https://your-app.com` before the shot.

| Stem | Route | State | Used by |
|---|---|---|---|
| `integrations` | `/settings?tab=integration-kestrel-crm` | Kestrel CRM, Connected: what it can do, who can connect, recent updates | integrations |
| `my-connections` | `/my-connections?tab=service-portside-calendar` | Portside Calendar connected as Olivia; two services with the not-connected dot | integrations/services |
| `ai-tool-permissions` | `/settings?tab=ai-tool-helpdesk` | Quayside Helpdesk, 6 of 7 tools on, a mix of settings, Delete off | integrations/ai-tools |
| `ai-tool-connections` | `/settings?tab=ai-tools` | The organisation's setting on **On** | integrations/ai-tools |
| `chat-approval` | `/chat/<id>` | "Log my call with Dana…": the approval card | integrations/approvals |
| `chat-approved` | `/chat/<id>` | The same request after **Approve** | integrations/approvals |
| `webhook-updates` | `/settings?tab=integration-kestrel-crm`, scrolled to Updates | Four "Started 1 run", one "No action" | integrations/webhooks-in |
| `webhook-log` | same route, scrolled to Sends, Recent sends expanded | Seven sends, one Failed (422) | integrations/webhooks-out |

### `start-claude` (2026-12-24, used by `/guide/get-started/`)

One file for both themes: the Claude desktop app after "I want to build an app using rocketflare.dev." Supplied by the site's
owner, who is happy for the account name in it to be shown. Scaled to 2880 px wide, otherwise unedited.

## What looked wrong in the app during the 2026-11-25 clean pass

1. **A fresh demo seed is not searchable by meaning on a real stack**: the seed embeds with deterministic vectors, so Search shows "4 documents were indexed with a different model…" until someone presses Re-index now.
2. **Returns policy stays Indexing forever**: the seed creates it pending with 0 passages and no job picks it up, so Home and Knowledge show "1 indexing" indefinitely (re-indexing did not touch it).
3. **Modal backdrop leaves the sidebar undimmed** (`groups`): the overlay dims the header and content but the sidebar stays at full brightness.
4. **Chat lists every retrieved document as a source**: the safety-inspection answer drew only on Fleet maintenance schedule, but "3 sources" puts Q3 warehouse safety audit first and Customs paperwork third. The thread title is the question cut at ~60 characters ("…and what"), and the model opened with "This is about Acme Logistics's own fleet policy, so I'll check the knowledge base."
5. **Analytics has two date-range controls** (`analytics`): the page's Last 7/30/90 days/Custom and the dashboard's own Today…12M/Custom/XTD bar.
6. The demo seed backdates Acme Logistics (created 11 Nov) but not Northwind Freight or Bluebird Clinics ("created 9m ago", "never" active).

Fixed since the earlier pass the same day: the mobile Agents list stacks (no clipped status column), the mobile chat card reaches the bottom, seeded research runs carry timeline steps, waited runs show "Ran · Waited" separately, no stale decision notification, Home and People agree on 8 people, and Search reads `?q=`.

## Earlier passes

- An earlier pass on 2026-11-25 (kit `b71c9093`) used a long-lived dev database; this clean pass replaces all of its frames.
- The first pass: kit commit `39790e4`, captured 2026-09-02 on the dev stack at :3000/:3001, same account. `groups` (`3fa71eb`, 2026-09-14), `feature-flags` and `admin-tenants` (`cffb14a`, 2026-09-15), the agents frames (`d9e4937`, 0.4.0, 2026-09-16) and `settings-mcp` (`8fb720f`, 2026-11-20) followed. The viewport must be set with the device pixel ratio (`emulate --viewport 1440x900x2` with the CLI) — `resize_page` alone gives a 1440×900 file

## SSO plugin captures (`sso-*`, used by `/plugins/` and `/plugins/sso/`)

The commercial `sso` plugin 0.1.0, installed in a kit checkout at `002b095`, captured 2026-11-09.

- Settings frames: the dev stack through its tunnel (signing in on `localhost` fails while `APP_URL` is the tunnel), signed in as Marcus Adeyemi, admin of Acme Logistics, on a live test connection to an Okta Integrator org
- `sso-login`: a separate non-dev Worker, built UI, `APP_ENV=staging` (`devLogin: false`, so no quick login and no Example SSO): `wrangler dev --name rf-sso-login-shot --port 3302 --inspector-port 9339 --persist-to <tmp> --var APP_ENV:staging --var APP_URL:http://localhost:3302`. The email field is filled in
- Tool: the chrome-devtools MCP browser, `emulate --viewport 1440x900x2`, viewport only
- **The settings frames are retouched in the DOM before capture, and nothing is saved.** These are a public site's images: replace the tunnel host with `app.acme-logistics.example`, the verified domain with `acme-logistics.example`, the connection id with `7f3a2c91`, the Okta org and app ids with `acme` placeholders, the group with `Logistics Admins`, the certificate body and fingerprint with placeholders, and the SCIM token prefix with bullets. Hide the second test connection and the `DEV` / `vdev` chrome

| Stem | Route | State | Used by |
|---|---|---|---|
| `sso-login` | `/login` | Non-dev login: Sign in with SSO above the email link form | `/plugins/` card, `/plugins/sso/` hero and `#sign-in` |
| `sso-connection` | `/settings?tab=sso` | Scrolled to the active Okta connection, step 1 | `#connect` |
| `sso-domains` | `/settings?tab=sso` | Steps 2 and 3, one verified domain and one group → role mapping, the top of step 4 | `#domains` |
| `sso-scim` | `/settings?tab=sso` | The end of step 3, step 4 with one token, step 5 with Require single sign-on **off** | `#scim` |

## Sites plugin captures (`sites-*`, used by `/plugins/` and `/plugins/sites/`)

The commercial `sites` plugin as merged to the commercial plugins repository's `main` at `dcd584b` (manifest 0.2.0, unreleased; needs kit 0.30.0), installed in a demo app at `~/tmp/sites-demo-app` (commit `b570410`), captured 2026-11-10.

- Stack: the demo's `wrangler dev` on `http://localhost:3421`, signed in with `/login?as=owner@example.test` (owner of the one workspace). Site hosts from `SITES_HOSTS`: `www.localhost:3421` and `docs.localhost:3421`. Content is the fictional company Pellorin
- Tool: `playwright-core` driving the installed Google Chrome headless, 1440×900 at `deviceScaleFactor: 2` → 2880×1800, viewport only. The theme is set by writing `localStorage.theme` (`rocketflare-light` / `rocketflare-dark`) in an init script before load
- **Read-only.** Nothing was typed into a saved field, published, built or translated: a block was selected from the Outline tab, a preview width was switched, the Publish menu and the Build with AI dialog were opened and closed, and the editor still read "No changes" afterwards. The Build with AI description was typed into the unsent dialog
- Retouched in the DOM before capture, nothing saved: the `DEV` badge and the `vdev` release label hidden (`visibility: hidden`), and on `sites-elements` a scratch element named "Blah" hidden
- `sites-public` is the public site, which has no dark theme: the page passes the same image as both `light` and `dark`. Its frame's URL bar says `www.pellorin.example`; the app frames say `app.pellorin.example`

| Stem | Route | State | Used by |
|---|---|---|---|
| `sites-editor` | `/sites/www/pages/<about>/en` | Outline tab, the Hero block selected, its fields in the right panel | `/plugins/` card and the `/plugins/sites/` hero |
| `sites-palette` | `/sites/docs/pages/<home>/en` | Tablet preview, the Hero block selected (from Outline), then the Blocks tab showing the palette | `#editor` |
| `sites-pages` | `/sites/www?tab=pages` | Four pages with en/fr state badges | `#pages` |
| `sites-publish` | `/sites/www/pages/<about>/en` | Publish menu open: Publish now, schedule, Unpublish | `#publishing` |
| `sites-language` | `/sites/www/pages/<about>/fr` | The French About page, language switch on fr, Translate from en in the toolbar | `#languages` |
| `sites-elements` | `/sites/www?tab=elements` | Site header and Site footer regions | `#blocks` |
| `sites-public` | `http://www.localhost:3421/` | The published English home page, light only | `#public` |
| `sites-build` | `/sites/www?tab=pages` → New page → Build with AI | Description filled in, Choose sources expanded, **not submitted** | `#ai` |
| `sites-forms` | `/sites/www/forms` → View | 0.4.0 pass (below): the contact submission's view, Workflow Succeeded with View run, the Summary and the Reply draft | `#forms` |

`sites-forms` was added in a later pass: the sites plugin 0.4.0 (commercial plugins PR #3, branch `feat/sites-form-events`, unreleased; needs kit 0.32.1), installed in a host at `~/tmp/sites-040-host` (kit 0.32.0 commit `750b36b` plus the plugin, uncommitted), captured 2026-11-10.

- Stack: `pnpm dev` on `http://localhost:3440` (API :3441), dev Postgres `sites-040-dev-pg` on :5745, signed in with `/login?as=owner@example.test`. The host's `app/index.ts` declared no site, which left the plugin dormant; `www` (`en` only, matching its data) was declared for the pass and the file restored afterwards
- Same tool and format as above: `playwright-core`, Chrome headless, 1440×900 at `deviceScaleFactor: 2`, theme by `localStorage.theme` in an init script
- **Read-only**: no new submission and no new agent run. The submission ("Ada Lovelace", a nonprofit-discount question) and its succeeded `sites.form-reply` run were made by an earlier pass on Workers AI
- Retouched in the DOM, nothing saved: the `DEV` badge, the `vdev` label and the TanStack Query devtools button hidden (`visibility: hidden`), and in the dialog only, the host organisation's name `Rocketflare` in the model's summary and reply replaced with `Pellorin`
- Also captured, not used (a feature has one frame): the Form block's **On submit, start** picker set to Draft a reply, on `/sites/www/pages/<contact>/en`

## Portal plugin captures (`portal-*`, used by `/plugins/`, `/plugins/portal/` and `/plugins/sites/`)

The commercial `portal` plugin 1.0.0 with `sites` 1.2.0, both as prepared for release (commercial plugins branch `release/sites-1.2.0-portal-1.0.0`), in a renamed copy of the kit made for the pass (kit code from the branch that became 1.17, its manifest still 1.16.1), captured 2026-12-25.

- Stack: `pnpm dev` on `http://localhost:3585`, its own dev Postgres, `TENANCY_MODE=single`, `APP_NAME=Pellorin`, `DEV_WORKERS_AI=off`, `SITES_HOSTS=partners.localhost=partners`. The app and its database were deleted afterwards
- Content is fictional: Pellorin, the harbour-buoy maker of the sites frames, and six partner firms of kind `partner` in portal's own tiers (Silver, Gold, Platinum). Firms, audiences, pages, menus and the invitation were made through the app's API, and four firms' people joined through their emailed links (`Skerry` has three people and one open invitation). Two firms' directory entries were written by staff
- The site has a theme of its own and six blocks written for the pass: brand bar, hero, page title, price list, notice, and `firm-overview`, an app block whose `load` answers invented orders by firm, where a real app reads its own table
- Audiences: Trade prices (all three tiers), Senior partners (Gold and Platinum), Firm managers (manages their organisation)
- Tool: `puppeteer-core` driving the installed Google Chrome headless with throwaway profiles, 1152×720 at `deviceScaleFactor: 2.5` → 2880×1800, viewport only, so the text reads in a half-width frame; `portal-audiences` 1440×900 @2, `portal-access` 1280×800 @2.25 and `portal-invite` 960×600 @3 (same size); `m-portal-firm` 390×844 @3, mobile and touch. Theme by `localStorage.theme` before load
- Retouched in the DOM, nothing saved: the `DEV` badge and the TanStack Query button hidden
- The site has no dark theme, so its frames are one file passed as both `light` and `dark`. Their URL bar says `partners.pellorin.example`, the app's `app.pellorin.example`

| Stem | Route | State | Used by |
|---|---|---|---|
| `portal-firm` | site `/firm` | Signed in as Isla Moray, who manages Skerry Marine Services (Gold), light only | `/plugins/` card, the `/plugins/portal/` hero |
| `portal-prices` | site `/firm/prices` | The same person: early access, trade prices, fitting guides, light only | `#who-sees-what` |
| `portal-prices-silver` | site `/firm/prices` | Signed in as Wen Castell of Northquay Moorings (Silver): no early access, light only | `#who-sees-what` |
| `portal-access` | `/sites/partners/pages/<prices>/en` | Outline tab, the first Price list selected: Show to Senior partners | `#choose` |
| `portal-invite` | site, an invitation's link | Ada Finch's invitation to Skerry, not accepted, light only | `#joining` |
| `portal-team` | site `/firm/team` | Isla Moray: three people, one invitation, light only | `#team` |
| `portal-directory` | site `/installers` | Signed out, six firms, light only | `#directory` |
| `portal-org` | `/portal/orgs/<skerry>` | As an owner: contacts, one invitation, the directory entry | `#staff` |
| `portal-preview` | site `/__preview/as/…/firm/prices` | From Northquay's staff page, As a colleague, then the two menu links, light only | `#preview` |
| `m-portal-firm` | site `/firm` | Isla Moray on a phone, light only | `#blocks` |
| `portal-audiences` | `/sites/partners?tab=audiences` | Go by Tier, three audiences | `/plugins/sites/#audiences` |

## Mobile plugin captures (`m-mobile-*`, used by `/plugins/` and `/plugins/mobile/`)

The commercial `mobile` plugin 0.1.0 before its release, in a throwaway kit app cut from the kit's 1.18 work, captured 2026-12-25.

- An iPhone 17 simulator on iOS 27, 1206×2622 scaled to 1000×2175, light only: the phone app has one theme, so one file is passed as both `light` and `dark`. The status bar is set to 9:41 with `simctl status_bar`
- The two `m-mobile-preview-*` are from an Android 16 emulator, 450×1000: Preview is Android only. Retake them at the emulator's full size
- Content is the kit's demo seed: Acme Logistics and Priya (`member@example.test`). The app is named Acme Field. No retouching
- Not used: the sign-in captures, which show a development address

| Stem | Screen | State | Used by |
|---|---|---|---|
| `m-mobile-home` | Home tab | Priya, the web app's Home page | `/plugins/` card, the hero, `#screens` |
| `m-mobile-chats` | Chat tab | Three conversations | `/plugins/` card, the hero, `#screens` |
| `m-mobile-more` | More tab | The pages, the lock switched off, Priya's account | `/plugins/` card, the hero, `#security` |
| `m-mobile-chats-offline` | Chat tab | No connection, the saved list | `#offline` |
| `m-mobile-chat-offline` | A conversation | No connection, What papers do EU shipments need? | `#offline` |
| `m-mobile-inbox` | Inbox tab | Two requests from an agent, one unread | `#approvals` |
| `m-mobile-request` | An agent's request | Waiting for an answer | `#approvals` |
| `m-mobile-preview-start` | Rocketflare Preview | One project opened before | `#preview` |
| `m-mobile-preview-open` | Rocketflare Preview | Acme Field open, Priya signed in | `#preview` |

## Desktop plugin captures (`desktop-*`, used by `/plugins/` and `/plugins/desktop/`)

The commercial `desktop` plugin 0.1.0 before its release, in a throwaway kit 1.19 app with every kit example added, captured 2026-12-26.

- The real app window on macOS, at 2x, by window number: `screencapture -x -o -l<window>`. Its corners are clear and it has no shadow. The page draws no browser frame around a shot without a `url`
- Content is the kit's demo seed: Acme Logistics and Olivia (`owner@example.test`), and three people who accepted an invitation, for the unread count. The app is named Acme Desktop. The model key was a placeholder: nothing on screen was answered live
- Hidden in the DOM: the `DEV` badge. Theme by `localStorage.theme`, then a reload

| Stem | Route | State | Used by |
|---|---|---|---|
| `desktop-home` | `/` | Home, 3 unread | `/plugins/` card, the hero |
| `desktop-run` | `/agents/runs/<id>` | A finished research run | `#window` |
| `desktop-chat` | `/chat/<id>` | Late deliveries on the Rotterdam lane | `#notifications` |
| `desktop-sign-in` | the app's own first screen | Not signed in, light only | `#sign-in` |

## Rocketflare Launch captures (`launch-*`, used by `/launch/`)

Not the kit: these are frames of Rocketflare Launch (`rocketflare-dev/rocketflare-launch`), the company
console the `/launch/` overview describes.

- Launch commit: `ae81e3d` (`main`), captured 2026-10-05
- Instance: the local dev Launch at `https://local.clewro.com` (`pnpm dev` + `pnpm dev:tunnel`), signed in
  with the dev quick login **Owner** (Olivia Bennett, Acme Logistics)
- Tool: the chrome-devtools MCP browser, `emulate --viewport 1440x900x2` → 2880×1800 PNG, viewport only
- Theme: Launch's own toggle (`button[aria-label^="Switch to"]`, `data-theme` = `launch-light` /
  `launch-dark`), then the `DEV` badge hidden (`visibility: hidden` on the header element whose text is `DEV`)
- The page URL bar in the deck says `launch.your-company.com/…`; the frames themselves show `clewro.com` hosts

| Stem | Route | State | Used by |
|---|---|---|---|
| `launch-create` | `/apps` → **Create app** | Dialog filled in, **not submitted**: Name "Expense approvals", slug `expense-approvals` with its staging/production hosts, owner team Finance (Department), description "Submit receipts, route them to a manager, export the month to Finance.", Deploy staging now on. The two real apps (Gate check, hola world) behind the overlay | `#create` |
| `launch-session` | `/apps/hola-world/sessions/652579a8-…` | The "Upgrade kit 0.15.5 → 0.17.0" session, Ready: chat scrolled so the agent's porting-notes summary and the follow-up "make sure you look at all the other upgrade versions" are in view (the scroll container moved so that message sits ~470 px below the top of the pane — the bottom of the thread holds push errors), Ship panel with lint / typecheck / tests passed on Neon gate branch `gate-waq6tezmnnf7-1`, live preview of the app's sign-in page | `#build` |
| `launch-approval` | `/approvals/72e15ad0-…` | Production deploy of Gate check, **Approved**: why they asked, what would go to production, Who decides (owners or admins, 1 of 1, self-approval not allowed), the decision by Marcus Adeyemi | `#ship` |
| `launch-audit` | `/audit` | Integrity panel (Verify / CSV / JSON Lines, **before** pressing Verify — the result line reports unsealed events on a dev instance whose sealing cron is idle) and the event table: session, upgrade and setting events | `#control` |
| `launch-app` | `/apps/hola-world` | Overview: Staging v0.15.8 up, "1 change not live" with **Ship v0.15.8 live**, Live v0.15.7 up, Kit "Requires upgrade → 0.17.0" with the upgrade session needing its owner, Active sessions | `#fleet` (`crop="top"`) |
| `plugin-guide` | `/guide` on a demo app with the **guide** plugin (3.10.0, kit 0.31.0) installed | Getting started open; Ask the Guide pane asked "How do I invite a colleague?" and answered in numbered steps (no raw footnote marks — retake if the model leaves `[^n]` in the text). Captured 2026-11-10 by the CLI daemon, same viewport and sign-in as above | 1440×900 @2 | `/plugins/guide/` hero |
| `plugin-google` | `/settings?tab=integration-google` on a demo app with the **google** plugin (0.1.0, kit 1.21.0) installed | Signed in as Hannah Kowalski, owner of Northwind Freight (`hannah.kowalski@northwind.example`), nobody connected. Google turned on, Products tab: Calendar, Tasks and Drive on, the rest off; Dev badge hidden with its own button. Captured 2026-12-26 with the chrome-devtools MCP browser before either release | 1440×900 @2 | `/plugins/google/` hero |

Not captured: **Secrets / grants** (the deck's fleet slide describes grants in text instead).

## Echo captures (`echo-*`, `m-echo-*`, used by `/echo/`)

Not the kit: frames of Echo (`rocketflare-dev/echo`), the team chat app the `/echo/` page describes.

- Echo 0.16.0 (`29b6668`), captured 2026-12-28 from its dev server (http://localhost:3140), headless Chrome, 1440×900 @2 → 2880×1800 PNG, viewport only
- Workspace: **Demo Kitchen**, the made-up one Echo creates for an app store's reviewer, with more messages added through its API. Never take these from a real workspace, unless its owner supplies them (`echo-tools`)
- Theme: `localStorage.theme` = `rocketflare-light` / `rocketflare-dark`
- DOM retouching: the DEV badge is hidden, and in `echo-answer` the words "Message deleted" left by a question asked too early
- `echo-noticed`, `echo-decisions`, `echo-remember`, `echo-home` and `echo-community`: captured 2026-12-29 from the branch of Android 0.8.0, whose web screens are 0.24.0's. Maya was made the workspace's owner for them, and the offer of notifications was dismissed
- Every answer from Echo is its own, unedited (Workers AI)

| Files | Route | Shows |
|---|---|---|
| `echo-answer` | `/channels/<suppliers>` as Tom Okafor | `Farm delivery terms.txt` sent and added to the Knowledge base, then "@Echo when does the farm need our list, and is there a minimum order?" with its answer and three sources in the thread |
| `echo-channels` | `/channels/<general>` as Sam Reyes | the channel, with the ravioli thread open |
| `echo-ask` | `/ask-echo` as Sam Reyes | "Who is on front of house this Friday, …" with its answer and three sources |
| `echo-knowledge` | `/documents` as Tom Okafor | one document (shown with `crop="top"`) |
| `echo-private` | `/channels?view=new` | the name january-rota, Private chosen (shown with `crop="top"`; not saved) |
| `echo-noticed` | `/channels/<general>?thread=` as Sam Reyes | "Are we open on Mondays in January?", answered by Echo unasked, from a recorded decision |
| `echo-decisions` | `/channels/<suppliers>?decisions=` as Maya Lindqvist | one decision recorded, and Echo suggesting another |
| `echo-remember` | `/channels/<suppliers>?thread=` as Tom Okafor | "@Echo remember this" and what it kept |
| `echo-home` | `/home` as Sam Reyes | a mention and a direct message waiting |
| `echo-tools` | Your account → My connections → Google, on echo.rocketflare.dev (0.24.0) | the one real workspace shown: Clifton’s own screenshots of the Rocketflare workspace, 2026-12-29, used at their request. Window’s bottom edge trimmed to 3456×1890 |
| `echo-community` | `/community/demo-kitchen-home-cooks`, signed out | the public page of a community channel |
| `m-echo-general`, `m-echo-answer` | the Android app 0.6.0 on an emulator | light only |

## houston captures (`houston-*`, used by `/houston/`)

Not the kit: frames of houston (`rocketflare-dev/houston`), the open-source observability app the `/houston/` page describes.

- houston commit: `9eabdf4` (`main`: Home across projects, Issues, Events, Database and AI pages), captured 2026-12-29. Every frame but `houston-login` was retaken; `houston-login` is still from 2026-11-29 (`b5bd471`)
- Stack: houston's own dev server (`npm run dev`, http://localhost:5299) against dev Basin streams, project **demo**. Data: `scripts/seed.ts` three times over an hour, several `npm run otel:dogfood` runs, two deploy events (checkout 1.8.0, payments 2.3.1), and a scripted story in the `orders` service: deploy 1.9.0, then a TypeError in `applyDiscount`, then deploy 1.9.1 without it. For `houston-tail`, a 60-second `seed.ts --follow --rate 5`
- Signed in with the dev-only **Admin login** button on `/login`. The rail shows the dev admin, `admin@example.com`, a placeholder
- Tool: a headless Chrome script (puppeteer-core from `scripts/verify`), viewport 1440x900 at 2x → 2880×1800 PNG, viewport only
- Theme: houston's own switch (`input[value=light|dark]`, persisted in `localStorage['hs:theme']`, `data-theme` = `houston-light` / `houston-dark`; drizzle-cube pages follow through `.dark` on `<html>`), focus blurred before each shot
- DOM retouching: only on `houston-login`, the dev-only Admin login button, its note and the "or" under it are hidden (`display: none`), so the frame shows what a deployed houston shows
- The frames' URL bar says `houston.your-company.com/…`
- **Written for this pass, through the UI:** one notebook question from Home's box. The monitor editor was filled in and tested, never created; the Explorer question was proposed, never applied
- **Terminals on the page:** `#cli` is real `houston` CLI output from the same data, shortened. `#loop` is a written example of a Claude Code session: its houston commands were run against this data and its counts and error rates are what they returned; the code change, the tests and the pull request are made up

| Stem | Route | State | Used by |
|---|---|---|---|
| `houston-dashboard` | `/dashboards/overview?last=1h` | Houston overview (Default), All projects, last hour: Requests 10K, Error rate 0.74 %, p95 931 ms, Log lines 63K, Error logs 2K, Services 9, and four charts | hero |
| `houston-home` | `/` | The band says Yes: 1 monitor firing, 9 new issues in 1 project; project cards, Needs attention, Recent deploys, Dashboards, Notebooks | `#home` |
| `houston-dashboard-edit` | `/dashboards/<id>` → Edit | "Service Health: Errors and Latency" (saved from the notebook) in edit mode: Done, Add chart, Add text, Filters (Service, Log severity), Error spans by service, Latency percentiles by service | `#dashboards` |
| `houston-notebook` | Home → ask "Which services had the most errors in the last hour, and how is their latency?" → `/notebooks/<id>?last=1h` | After the answer, from the top: errors by service table and summary, error spans and error rate by service; the Questions pane with the agent's steps | `#notebooks` |
| `houston-explorer` | `/explorer?project=demo&last=1h&f=severity~in~["WARN","ERROR","FATAL"]` | One severity chip, the stacked FATAL/ERROR/WARN histogram with the still-arriving band; 200 rows (dogfood WARN rows on top) | `#explorer` |
| `houston-ask` | `/explorer?project=demo&last=1h` → ask "errors by service in the last hour" → Propose | The Proposed panel: severity in ERROR, FATAL, count by service, Apply / Discard; the unfiltered histogram behind | `#questions` |
| `houston-trace` | `/traces/24716769…?project=demo&ts=…` | POST /api/checkout, 19 spans over 5 services, colour by type, hatched self time, 5 logs | `#traces` |
| `houston-trace-ai` | `/traces/7a26f4cc…?project=demo&ts=…&span=…` | POST /api/support/messages, an AI span selected: model, provider, tokens (cached apart), finish and latency | `#send` |
| `houston-tail` | `/tail?project=demo` | Live, 5.0/s, after ~35 s of the bounded `--follow` run | `#tail` |
| `houston-monitor-edit` | `/monitors/new?project=demo&last=1h&signal=spans&agg=p95:duration_ns&by=service` | New monitor "Slow services: p95 latency", > 1500 ms over 5m, every 5m; preview Last 1h; Test now → Firing, 3881.2 ms, 3 of 9 groups over (not saved) | `#monitors` |
| `houston-services` | `/services?project=demo&last=1h` | 9 services with spans, error rate, p50/p95, logs, error logs (short page: shown with `crop="top"`) | `#services` |
| `houston-issue` | `/issues/<id>?project=demo&last=1h` | The `orders` TypeError, open: hourly chart, latest message and stack trace, one sample, version 1.9.0, its deploy | `#issues` |
| `houston-database-statement` | `/database?project=demo&last=1h&statement=<id>` | Database time, the ranked candidates, the drawer open on SELECT order_lines (repeated in one trace) | `#database` |
| `houston-ai` | `/llm?project=demo&last=1h` | Cost ≥$6.17, 793 calls, 79.7 % of input from cache; cost chart and table by model, two models unpriced | `#ai` |
| `houston-events` | `/events?project=demo&last=1h` | Six event names, stacked chart and table (short page: shown with `crop="top"`) | `#events` |
| `houston-login` | `/login` (signed out) | Continue with Google, the email field and button, the dish illustration (Admin login hidden, above) | `#team` |

The trace timestamps are epoch ms of a span in the trace (Basin searches ±1 h around `ts`). Seeded traces age out of a dev bucket's search window only if the bucket is cleared; to retake, seed again and pick a recent checkout trace (`houston spans http_route=/api/checkout`) and a recommendations trace with an AI span (`houston spans 'attr.gen_ai.operation.name?' service=recommender`). Retaking the notebook frame means asking again: the answer will differ.

### What looked wrong in houston during the 2026-11-29 pass

1. **The notebook agent can pick a chart houston does not bundle**: Save as Dashboard drew one card as a heatmap, which rendered "Missing Dependency: The heatmap chart requires the @nivo/heatmap package."
2. **Switching theme leaves dashboard edit mode**: after a theme flip the dashboard was back in view mode.
3. The dev database has two projects, "Demo App" (`demo-app`) and "demo"; the seed writes to `demo`.
