# rocketflare.dev — the marketing site

A static Astro 6 site for [Rocketflare](https://github.com/rocketflare-dev/rocketflare), served from
one Cloudflare Worker (`worker/index.ts` adds a single `/api/github-stars` route). No UI framework,
no client bundles, one design-token file. `README.md` is the human overview; this file is the
working rules. **Read `docs/VOICE.md` before writing or changing any copy**: who we write for, how we
sound, the words we avoid and the shape of each kind of page.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321 (Astro only; /api is not served)
npm run build      # astro check → tsc (worker) → astro build → dist/   ← the gate, run before every push
npm run preview    # serve dist/ locally
npx wrangler dev   # the real Worker: assets + /api/github-stars
npm run types      # regenerate worker-configuration.d.ts after editing wrangler.jsonc
```

Verification after any change (all four must be clean):

```bash
npm run build
grep -rn '#[0-9a-fA-F]\{3,6\}\|rgba(' src --include='*.astro' | grep -v BaseLayout | grep -v LogoMark   # nothing
ls dist/_astro/*.js 2>/dev/null   # nothing — scripts are inlined, never bundled
grep -rl "fonts.googleapis" dist  # nothing — fonts are self-hosted by the Fonts API
```

### The full pass (before a release)

Serve `dist/` through the real Worker, not `astro preview` — preview 404s `/api/github-stars`
(a console error Lighthouse counts against best-practices) and serves `/install.sh` with no
`Content-Type`:

```bash
npm run build && npx wrangler dev --port 4399 --ip 127.0.0.1     # http://127.0.0.1:4399
curl -sI http://127.0.0.1:4399/install.sh | grep -i content-type  # application/x-sh
curl -s http://127.0.0.1:4399/install.sh | cmp - ../rocketflare/scripts/install.sh   # byte-identical
curl -s http://127.0.0.1:4399/sitemap-0.xml | grep -c '/og/'     # 0
npm run check:releases                                           # /changelog/ matches the kit's docs/upgrades/
npm run check:plugins                                            # plugin versions, tags and changelogs + every synced README match GitHub
npm run check:security -- --ref <tag>                            # the vendored security docs match the kit at that ref
```

Then the three scripts in `scripts/verify/` (plain Node; `puppeteer-core`, `lighthouse` and
`axe-core` are pinned in `scripts/verify/package.json`, a package of their own that the site's
`npm install` and CI never touch — the first run installs it with `npm ci` there. They drive the
installed Google Chrome headless with a throwaway profile, and read `BASE` / `CHROME_PATH` from the
environment if the defaults are wrong). All three exit 1 on a miss:

```bash
node scripts/verify/lighthouse.mjs   # mobile + desktop on /, /tour/, /install/, a use case, /changelog/, /guide/auth/
                                     # → one row per run, ≥ 95 in every category; failing audits listed under it
node scripts/verify/axe.mjs          # axe in BOTH themes on those + /guide/ — the contrast gate (Lighthouse only sees day)
node scripts/verify/checks.mjs       # everything else, one ok/FAIL line each:
```

What `checks.mjs` asserts — **LCP** on `/` is hero text (the `h1`, `p.lede` or
`p.owned-line`) at 1440 and 390, never an image · **widths** 390/768/1024/1440 on `/`, `/tour/`, `/install/`:
`scrollWidth <= innerWidth`, the rocket clear of the lede, every tab ≥ 24px tall · **no JS**: no
`.reveal` at `opacity: 0`, `.tablist` and `.copy` gone, every panel visible with its heading, nav
links visible · **JS on**: after scrolling through, nothing left at `opacity: 0` · **reduced motion**:
nothing animating, nothing hidden · **themes**: `picture.light` / `picture.dark` swap with
`data-theme`, the rocket renders · **structure**: one `<main>`, one `<h1>`, no heading skipped, every
`svg.diagram` has a `<title>` and an `aria-describedby` that resolves, no short `alt`, no unnamed
button · **keyboard**: first Tab is the skip link (on screen after its transition, Enter → `#main`),
a visible `outline` on the band, on `.bg-lift` and in a terminal, ArrowRight on a tab moves
selection + focus and syncs the hash. Screenshots in both themes are still read by eye — the
scripts prove the mechanics, not the taste.

## Layout

| Path | What it is |
|---|---|
| `astro.config.mjs` | `site`, the sitemap filter, the two font families (Fonts API) |
| `src/layouts/BaseLayout.astro` | **every token**, both themes, the global utilities, the theme boot script |
| `src/layouts/GuideShell.astro` | the frame of the whole /guide/ section, index included: the grouped left nav (`GuideNav.astro`, also in the drawer) with Overview first, the page's title at the top of the centre column (`header` slot), and the "On this page" rail (`wide` leaves it out, as on the index). Both rails stick exactly where they start (`--site-nav-h` + `--body-top`); rows ≥ 24px (Lighthouse target-size); a tall window shows the whole list, a shorter one scrolls it; the left nav keeps its scroll position from page to page (sessionStorage, restored by an inline script before first paint, the one other `is:inline` script). Body text is 18px, tables and cards 16px, the nav and captions 15px or more: don't go smaller. The frame is the window's full width, like the site nav: the left nav sits at the left edge, "On this page" at the right, and the content is centred between them (74ch, or 1000px on the index). "On this page" shows from 1360px; below that "On this page" goes first (a page with its own in-page contents, like the build guide, hides it from 1360px), and the left nav at 900px, where a menu button before the logo (Nav.astro's `start` slot, filled through BaseLayout's `nav-start`) opens the same list and the page's sections in a modal `<dialog>` drawer; without a script that button is a link to /guide/ |
| `src/layouts/ConceptLayout.astro` | a capability page inside that shell: the crumb, icon, h1 and lede, prose styles, the "Under the hood" section (the page's `technical` slot), Read next for an Integrations page, pager, and the headings for the rail, read from the page's h2/h3 (a heading with no id gets one from its text; one a page set is kept) |
| `src/data/pages.ts` | the page registry — nav, footer (each page names its column), llms.txt and the sitemap filter read it |
| `src/data/concepts.ts` | the Guide's list (under `/guide/`; `/capabilities/` redirects there): groups (each with a colour and icon its pages share), order, paths, the Integrations pages' longer titles; `CONCEPT_COUNT`, `numberWord()` |
| `src/data/site.ts` | every external URL |
| `src/pages/index.astro` | the landing page |
| `src/pages/{tour,install}.astro` | the tour; Install Rocketflare (literals from `src/data/get-started.ts`). The "Get started" buttons go to `/guide/get-started/`, the plain-English page |
| `src/pages/echo/index.astro` | Echo, our team chat app: a sibling product laid out like `houston.astro`. Source-available (Elastic License 2.0), so never "open source" or MIT. Its legal pages are beside it |
| `src/pages/changelog.astro` | the kit's releases + how one reaches an existing copy; entries from `src/data/releases.ts`, which mirrors the kit's `docs/upgrades/*.md` frontmatter — regenerate with `npm run sync:releases`, gate with `npm run check:releases` before a release. Porting instructions stay in the kit and are linked, never restated |
| `src/pages/hosting.astro` | the two ways to host: your own Cloudflare account, or run by us. Our service is new and we hold no security certification yet: `STATUS` says where each one is, and nothing on the site may word one as held before it is |
| `src/pages/plugins/{index,[id]}.astro` | the plugin catalogue (a searchable grid of small cards) and one page per plugin. Facts — requires, skills — come from `src/data/plugins.ts`; a public plugin's version, install tag, `kit` range and its own changelog entries come from `src/data/plugin-releases.ts`, generated by `npm run sync:plugins` from the repository's tags (each plugin's latest of `<id>-vX.Y.Z` and the plain lockstep `X.Y.Z` tags up to 3.14.0), the manifest at that tag (`plugin.json`; a release before 4.0.0 has `rocketflare-plugin.json`, whose `minKit` is read as `>=minKit`) and `CHANGELOG.md` on `main` (a `## <id> X.Y.Z` section is that plugin's; a lockstep `## X.Y.Z` section is split by its `**<id>** —` paragraphs). Never hand-edit a version. The prose below them is the plugin's own README, synced into `src/content/plugins/<id>.md` by `npm run sync:plugins` (from GitHub `main` by default, `--from <checkout>` to draft pages for a release that is not out yet, `--ref <tag>` to pin — READMEs are docs and improve without a plugin release). `npm run check:plugins` fails when a synced copy is stale; the build fails when a plugin declares `readme` and has no copy. Edit the README in rocketflare-plugins, never the synced file. A commercial plugin (`availability: 'partners'`) has no repository, changelog or README fields: it sits in its own Commercial band on the catalogue and says it is for partners, the sync skips it, and the site never names its private repository. An entry in `src/data/plugin-showcases.ts` (copy, feature sub-navigation, screenshots) gives it a wide card and the `PluginShowcase.astro` page; without one it keeps the plain template |
| `src/pages/security.astro`, `src/pages/security/**` | /security/ (posture from `src/data/security-posture.ts`, every line one the kit's docs state; actors mirror `docs/THREAT-MODEL.md`), the track record (`src/data/security.ts`) and the kit's three security docs at `/security/{threat-model,audit,policy}/`, rendered by `[doc].astro` from `src/content/security/*.md`. Those copies are vendored by `npm run sync:security` from a local kit checkout (`git show <ref>:<path>`, kit `../rocketflare` or `--kit`, ref `SECURITY_DOCS_TAG` or `--ref`), which maps every link (between the three → their pages, `CONCEPTS.md#section` → its concept page, anything else → GitHub at the tag) and fails on one it cannot map. The three are never linked on GitHub. Edit them in the kit, never the copies |
| `src/pages/og.astro` | the 1200×630 template `public/og-image.png` is captured from (noindex, not in the registry) |
| `src/pages/404.astro` | the not-found page, served with a 404 status for any path with no asset (`not_found_handling: "404-page"` in `wrangler.jsonc`). Its canvas sky is a port of Rocketflare Launch's sign-in rocket — the one script over the 40-line rule, accepted because the page is decorative and works without it. `noindex`, not in `pages.ts`; the sitemap drops 404 pages itself |
| `src/pages/launch.astro` | the Rocketflare Launch overview for prospective users and investors: a scrolling deck (arrow keys, dots, prints one slide per page) with no masthead — the site nav is hidden and a lone logo at the top links home. Snap only on screens a slide fits (≥ 1000 × 700); a Next link ends every slide. Shared by link only — `noindex`, not in `pages.ts`, in `SITEMAP_EXCLUDED_PATHS`. Every claim must be true of Launch as built; its frames are the `launch-*` rows in `src/assets/screens/MANIFEST.md` |
| `src/pages/guide/*` | /guide/: the index, one page per subsystem, and under `integrations/` the Integrations overview, one page per kind of integration and the developer's guide. Every page is an entry in `src/data/concepts.ts`, not a row in `pages.ts`. The Integrations pages' claims are true of the kit's integration docs (`docs/CONCEPTS.md` §17, `.claude/rules/kit/integrations.md`). Was /concepts/ and /integrations/: `MOVED` in `worker/index.ts` 301s every old path and its `.md` twin, so a page that moves or is renamed adds a row there |
| `src/pages/llms.txt.ts` | the llms.txt map, generated from `pages.ts` + `concepts.ts` |
| `src/components/SectionHead.astro` | eyebrow / h2 / lede, optional audience tag |
| `src/components/Callout.astro` | boxed aside with an icon chip (`tone`, `title`, `icon` slot) |
| `src/components/Steps.astro` | numbered or dotted steps on a timeline; row ≥ 760px |
| `src/components/Terminal.astro` | command transcript with a JS-only copy button |
| `src/components/AgentChat.astro` | you/agent bubbles, optional ✔ checklist, CSS-only stagger |
| `src/components/Tabs.astro` | tab strip over named slots; stacked without JS |
| `src/components/Screenshot.astro` | day + night `<Picture>` pair in a browser frame |
| `src/components/Diagram*.astro`, `diagram-text.ts` | inline-SVG diagrams. Steps, Fanout and Cascade size their pills from the label (`textWidth` in `diagram-text.ts`) and carry a second, stacked drawing that a container query swaps in below 600px; Sequence keeps a minimum width and scrolls in its own region. Arrowheads are `markerUnits="userSpaceOnUse"`, `ARROW` units, tip on the line's end |
| `src/components/ConceptIcon.astro` | the icon set (add a glyph before using a new name) |
| `src/components/{SkyScene,LandingScene,CloudDivider,LogoMark,Nav,Footer,GitHubStars}.astro` | the shell |
| `src/assets/screens/` | screenshot sources + `MANIFEST.md` |
| `public/` | `favicon.svg` (3-fill mark) + PNGs, `logo.svg` (full mark), `og-image.png`, `site.webmanifest` |
| `worker/index.ts` | the only server code: the canonical host, `/api/github-stars`, and `MOVED` (301s for renamed pages and their `.md` twins) |
| `scripts/verify/{lighthouse,axe,checks,og}.mjs` | the release pass ("The full pass" above) and the OG capture; `lib.mjs` is the shared headless-Chrome launcher |
| `.github/workflows/deploy.yml` | main → deploy; PR → build + preview version |

## Rules

### Tokens only
Every colour is a custom property declared in **both** themes in `BaseLayout.astro` and used as
`var(--…)` — in CSS, in inline SVG attributes, everywhere. The only file allowed a raw hex outside
BaseLayout is `LogoMark.astro` (fixed brand fills). Binary assets (PNG) are not covered. The grep
above enforces it. Don't write `&#123;`-style numeric entities either (they trip the grep); use
`&lbrace;` / `&rbrace;`.

The palette: `--blue --blue-bright --cyan --cyan-soft --yellow --yellow-bright --orange --red
--purple --green`; sky `--sky-top/mid/bottom --cloud --cloud-soft --cloud-shade`; surfaces `--bg
--card --card-alt --code-bg --code-text --border --border-bright --text --text-muted --text-bright
--shadow --shadow-sm`; tints `--tint-<colour>`; `--sun --star`. Added by the overhaul:

| Token | Use |
|---|---|
| `--on-accent` | text on a solid blue accent (`.btn-secondary`, the selected tab, step numbers) |
| `--on-orange` | text on the brand orange (`.btn-primary`, the skip link): white on it is 2.6:1 by day, so day uses the dark ink |
| `--ink-mix`, `--accent-ink`, `--orange-ink` | an accent used as small TEXT on a light surface — eyebrows, the current sidebar link, a "why" lead-in, the audience tag. `--accent-ink` is set by the `.tone-*` block as `color-mix(var(--accent) var(--ink-mix), var(--text-bright))`, `--orange-ink` is the same for the global `.eyebrow`; `--ink-mix` is 55% by day and 100% by night (the night accents already read on dark). Raw `--accent` / `--orange` stay for fills, borders and text on `.bg-band` |
| `--shadow-ink` | a colour for `drop-shadow()` (filters can't take `--shadow`) |
| `--frame`, `--frame-dots` | browser chrome around a screenshot |
| `--terminal-bg/-text/-prompt/-ok` | the Terminal component |
| `--bubble-user`, `--bubble-agent` | chat bubbles |
| `--band-bg`, `--band-ink`, `--band-muted` | a dark band section |
| `--step-1 … --step-4` | fluid type; h1 = step-4, h2 = step-3 |
| `--font-outfit`, `--font-mono` | emitted by the Fonts API; `--sans`/`--mono` wrap them |

Utilities (global): `.bg-sky` `.bg-band` `.bg-lift` `.measure` (62ch) `.tone-<colour>` (sets
`--accent` + `--tint`; defined once, never copy the block into a page). Themes are
`html[data-theme='day' | 'night']` — **never `prefers-color-scheme` in CSS**; the choice is
persisted by the boot script and the OS preference only seeds it.

### Motion
Every animation and transition is neutralised by the global `prefers-reduced-motion` rule in
BaseLayout. Any new animation must end in its visible state (`animation-fill-mode: both`) so a
near-zero duration lands on the right frame. Components may add their own `animation: none` too.

### No framework, no bundles
No UI framework, no `client:*` islands, no dependency that ships JS. Client behaviour is small
`<script>` blocks (< 40 lines each), progressive — everything must work with scripts off. The boot
script adds `html.js`; anything that only makes sense with a script is hidden until then
(`:global(html:not(.js)) .copy { display: none }`). Use a plain `<script>` (type-checked, deduped
per page, inlined by Astro because it's small) — `is:inline` only for the pre-paint boot. If
`dist/_astro/*.js` ever appears, a script crossed the inline limit: shrink it.

### Styles
**No panels with a coloured or thick top border, anywhere.** Set a section apart with its heading, an icon and space.
Astro scoped `<style>` per component; `:global()` only to reach slotted content or `html`. Respect
the existing rhythm (`.wrap` 1140px, `.wrap-narrow` 860px, section padding ≈ 5rem, radii 12–20px).

### The page registry
`src/data/pages.ts` is the list of top-level pages. Nav, Footer, `llms.txt` and the sitemap filter
read it. Adding a page: an entry there (`ready: false` while it's a placeholder → `noindex`, no
sitemap, still linked) + `src/pages/<slug>.astro`. Flip `ready` when the content lands.
`astro.config.mjs` imports `SITEMAP_EXCLUDED_PATHS` from it — a `.ts` import from an `.mjs` file, which works
because Astro bundles its config with esbuild before evaluating it; plain Node could not load it.

### Adding a capability page (+ diagram)
1. Entry in `src/data/concepts.ts` (slug, title, blurb, icon, group, `docs/CONCEPTS.md` anchor; the
   colour comes from the group and the path is worked out). One anchor belongs to one page: `sync:security` maps it there, so a
   page that shares a section uses `referenceAnchor`. Counts in copy derive from `CONCEPT_COUNT` — never type "thirteen".
   `title` and `blurb` are plain English; search terms go in `seoTitle` / `seoDescription`.
2. `src/pages/guide/<slug>.astro` with `ConceptLayout`; copy `tenancy.astro`'s shape: a first half
   anyone can read (`<h2>` sections, a screenshot, "Good to know"), then `<Fragment slot="technical">` with
   `<h3>` sections, which the layout draws as the "Under the hood" section (heading and icon) with `source={[…]}` inside it.
   `docs/VOICE.md` says what goes where. A page not yet rewritten has no `technical` slot and keeps the old
   layout, `.why` and `.note` boxes included.
3. A diagram is one of the `Diagram*` components with a data table or list beneath it; pass the
   table's id as `describedBy` (it becomes `aria-describedby`, and the `<title>` id derives from it —
   so it must be unique on the page). Inline SVG only, `var()` fills, `role="img"`. Stay under ~120
   lines per diagram; keep labels to three words. Non-numeric props are plain strings.

### Screenshots
`<Screenshot light={…} dark={…} alt="…" url="app…/path" caption="…" />` with two imports from
`src/assets/screens/<stem>.light.png` / `<stem>.dark.png` (1440×900). The component emits AVIF/WebP
at 720/1440 for both and shows one per theme; `priority` makes the day image eager (night stays
lazy); `crop="top"` for tall pages; `frame="none"` for a bare image. Every capture is a row in
`src/assets/screens/MANIFEST.md` (stem · kit URL · kit commit · captured on) — follow the procedure
written there so a stale capture can be retaken.

### The OG image
`public/og-image.png` (1200×630, the home page's `og:image`, and the fallback for a page with no card) is a
screenshot of `src/pages/og.astro` — a token-driven card (sky gradient, the mark, the headline with
its gradient second line, one subtitle, three pills) that hides the site chrome and pins the
document to 1200×630. The page is `noindex`, is **not** in `pages.ts` (it would reach the nav) and
is listed in `SITEMAP_EXCLUDED_PATHS` there.

Every other page has its own card, `public/cards/<slug>.jpg`: the same template with the page's headline,
description, address and first screenshot, and the product's own logo on houston's and Echo's. `og.mjs` reads
those from the built page and lists the cards in `src/data/cards.json`, which `BaseLayout` looks up. **A new
page, or a changed title or first screenshot, needs its card drawn again.** Regenerate with `dist/` served on
:4399 (as above):

```bash
node scripts/verify/og.mjs             # every card, and the home one
node scripts/verify/og.mjs /houston/   # only the pages named
npm run build                # so dist/ has the new files — then look at them once
```

### Branches, previews, deploys
**Never commit to `main`** — a push to main deploys to rocketflare.dev. Work on a branch, open a PR:
CI builds it and uploads a preview version at `pr-<n>-rocketflare-www.<subdomain>.workers.dev`
(`wrangler versions upload --preview-alias`, needs `preview_urls: true` in `wrangler.jsonc` and a
workers.dev subdomain on the account — if the account has none, that step fails and can be
removed; PRs from forks skip it because they have no secrets). The URL is posted as a PR comment.
Merging deploys. `npm run deploy` from a laptop is an escape hatch, not the path.
