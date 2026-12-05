/**
 * The kit's releases, mirroring the frontmatter of `docs/upgrades/*.md` in the kit repository.
 *
 * Hand-maintained on purpose, like every other kit literal on this site (CLAUDE.md, "kit literals"):
 * the site is a separate repository and must build without the kit checked out beside it. Keep it in
 * step when you cut a release — `npm run sync:releases` regenerates it from a sibling
 * `../rocketflare` checkout and is the easiest way to be sure.
 *
 * `summary` is the site's own one-line voice, not a copy of the note. The note itself is the
 * porting instruction and lives in the kit; link to it, never restate it.
 */
export interface Release {
	/** `X.Y.Z`, matching the git tag and the porting note's filename. */
	version: string
	/** ISO date, as in the note's frontmatter. */
	date: string
	summary: string
	/** True when an adopter has to change their own code, not just accept ours. */
	breaking: boolean
	/** True when the release ships a schema change (a copy regenerates its own migration). */
	migrations: boolean
	/** The areas it touches, for someone deciding whether to bother now. */
	areas: string[]
}

export const RELEASES: Release[] = [
	{
		version: '0.1.0',
		date: '2026-09-11',
		summary:
			'The first release: the whole kit, and the upgrade path that lets a copy absorb what comes next.',
		breaking: false,
		migrations: false,
		areas: ['api', 'ui', 'shared', 'db', 'cli', 'config', 'docs'],
	},
	{
		version: '0.2.0',
		date: '2026-09-14',
		summary:
			'Groups: decide who in an organisation can see which documents and dashboards. Chat and agent runs now speak AG-UI on the wire, a long thread forgets deliberately instead of overflowing, and every document has a viewer.',
		breaking: true,
		migrations: true,
		areas: ['api', 'ui', 'shared', 'config', 'docs'],
	},
	{
		version: '0.3.0',
		date: '2026-09-15',
		summary:
			'Feature flags: ship a half-built surface to production dark, then turn it on for one customer at a time — a percentage rollout or a per-organisation override, changed from the admin area with no redeploy.',
		breaking: false,
		migrations: true,
		areas: ['shared', 'db', 'api', 'ui', 'cli', 'config', 'docs'],
	},
	{
		version: '0.4.0',
		date: '2026-09-16',
		summary:
			'Human-in-the-loop agents: a run can stop and ask a person — approve this, which did you mean, fill this in — wait days for the answer, and carry on from where it parked. Every run has a page of its own that fills live while it works.',
		breaking: false,
		migrations: true,
		areas: ['shared', 'db', 'api', 'ui', 'config', 'docs'],
	},
	{
		version: '0.5.0',
		date: '2026-09-17',
		summary:
			'Plugins: a feature is a git repository copied into your app — never an npm package — that brings its own contracts, tables, routes, jobs, agent tools, pages and CLI commands. pnpm plugin installs, upgrades, removes and audits them; example-feature is the reference one, and it exists to be deleted.',
		breaking: false,
		migrations: true,
		areas: ['shared', 'api', 'ui', 'cli', 'db', 'config', 'docs', 'scripts', 'provisioning'],
	},
	{
		version: '0.6.0',
		date: '2026-09-17',
		summary:
			'Analytics leaves the kit and becomes a plugin of its own — dashboards, cubes and the query API now arrive by installing a repository rather than by being born in your codebase. A fresh clone still gets all of it; what changed is that you can take it out.',
		breaking: true,
		migrations: true,
		areas: ['shared', 'db', 'api', 'ui', 'cli', 'config', 'docs', 'scripts'],
	},
	{
		version: '0.6.1',
		date: '2026-09-17',
		summary:
			'Install a plugin and the gate stays green. A plugin can now declare the lines a core file needs and the host writes them, so installing one leaves a project that builds — with nothing left on a checklist for you to remember.',
		breaking: false,
		migrations: false,
		areas: ['config', 'scripts', 'ci'],
	},
	{
		version: '0.7.0',
		date: '2026-09-18',
		summary:
			'Writing a plugin is now writing against a contract rather than against the kit: it receives the database, the organisation, permissions and the rest as injected context, imports only from a handful of declared entries, and that surface has a version number and a generated reference of its own. Deleting an organisation now also removes what lives outside the database, which the cascade could never reach.',
		breaking: true,
		migrations: false,
		areas: ['api', 'ui', 'shared', 'db', 'cli', 'config'],
	},
	{
		version: '0.8.0',
		date: '2026-09-18',
		summary:
			'Writing a plugin no longer means guessing which kit releases it will work with. The kit publishes the surface it provides, a plugin records what it actually uses, and installing one compares the two — so an incompatibility is a named missing symbol with its replacement, found before a single file is copied, instead of a version range somebody has to keep true by hand.',
		breaking: true,
		migrations: false,
		areas: ['config', 'docs', 'shared'],
	},
	{
		version: '0.8.1',
		date: '2026-09-18',
		summary:
			'A coding agent working in a copy of the kit now starts lighter. The layer rules load only when it touches that layer, and the reference docs are named rather than pulled in whole, which leaves roughly 100k more tokens of context for your own work in every session.',
		breaking: false,
		migrations: false,
		areas: [],
	},
	{
		version: '0.9.0',
		date: '2026-09-18',
		summary:
			'A plugin can now offer a tool only to the organisations that turned it on, and keep each organisation’s own API key encrypted with the kit’s encryption rather than its own — the two things the new web-knowledge plugin needed to give agents web search.',
		breaking: false,
		migrations: false,
		areas: [],
	},
	{
		version: '0.10.0',
		date: '2026-09-25',
		summary:
			'See why a run went wrong: every chat turn, agent run and AI job is now a span tree you can read from the terminal with one CLI command, and export as OpenTelemetry to Langfuse, Phoenix or any backend — your existing Langfuse keys keep working.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'db', 'cli', 'config', 'docs'],
	},
	{
		version: '0.10.1',
		date: '2026-09-25',
		summary:
			'Your copy now tells you when the kit has moved on: open Claude Code and it mentions a newer release once per session, with what changed and where to start the upgrade.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.11.0',
		date: '2026-09-26',
		summary:
			'Know whether a prompt or model change made the answers worse: eval suites run against the real chat and agents, score them with checks and model judges, and flag every regression against a baseline — and a thumbs-down from a real user becomes a new case in one command.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'cli', 'docs'],
	},
	{
		version: '0.12.0',
		date: '2026-09-26',
		summary:
			'Plugins can now connect an organisation to outside systems: a callback route a third party can reach, a signed round trip for an admin’s consent, background checks of feature flags, and documents ingested by their upstream id so a re-sync updates rather than duplicates. The first plugins to use it connect Microsoft 365.',
		breaking: false,
		migrations: true,
		areas: ['api', 'db', 'docs'],
	},
	{
		version: '0.13.0',
		date: '2026-09-27',
		summary:
			'Plugins can now ship agent skills. A plugin declares them in its manifest and they install into .claude/skills, so your coding agent can set up and run what the plugin adds. The connectors and analytics plugins are the first to use it.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.14.0',
		date: '2026-09-27',
		summary:
			'Sign in with your company identity provider: any OIDC issuer (Okta, Entra ID, Keycloak, Auth0) can be added beside or instead of the built-in sign-in. CI can deploy through an external deployer and hold no Cloudflare token or database credential. Bootstrap can use an existing Postgres such as a Neon branch with no Docker, dev ports are configurable, and migrations now run as Neon’s owner role. All of it is opt-in.',
		breaking: false,
		migrations: false,
		areas: ['api', 'ui', 'shared', 'db', 'config', 'docs'],
	},
	{
		version: '0.15.0',
		date: '2026-09-27',
		summary:
			'Choose your database driver per deployment. New apps deploy on Neon’s serverless driver with no Hyperdrive, which scales to fleets of apps and works from sandboxes with no TCP; existing apps keep postgres.js through Hyperdrive and can use any Postgres. Local development is unchanged, one command with no extra container, and CI now tests both drivers. Nothing to do on upgrade unless you want to switch.',
		breaking: false,
		migrations: false,
		areas: ['api', 'db', 'config', 'docs'],
	},
	{
		version: '0.15.1',
		date: '2026-09-28',
		summary:
			'A hyphenated app name no longer breaks the evals script after a rename, and a test now keeps the kit’s own name out of its code identifiers.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.15.2',
		date: '2026-09-28',
		summary:
			'Renaming the kit now works for any app name: hyphenated names get the right API-key prefix and a green gate, upstream references are kept, and CI proves a renamed copy on every pull request.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'docs'],
	},
	{
		version: '0.15.3',
		date: '2026-09-28',
		summary:
			'Apps deploy with one gate per commit: the default-plugins gate now runs only in the kit, a commit already green in CI skips the gate on deploy, and the neon test run no longer times out.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'docs'],
	},
	{
		version: '0.15.4',
		date: '2026-09-28',
		summary:
			'An app’s deploy no longer fails its parity check: the deploy job runs the parity test alone, not the whole config suite that needs git history its shallow checkout lacks.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.15.5',
		date: '2026-09-28',
		summary:
			'Migrations run as a least-privilege database role: the role setup no longer tries to change attributes it cannot, so an app whose migration role lacks CREATEDB deploys cleanly.',
		breaking: false,
		migrations: false,
		areas: ['db'],
	},
	{
		version: '0.15.6',
		date: '2026-09-28',
		summary:
			'Magic links survive corporate mail scanners: opening the link no longer uses it up, and signing in takes one press of a button, so Safe Links and Mimecast stop breaking every login.',
		breaking: false,
		migrations: false,
		areas: ['api', 'ui', 'docs'],
	},
	{
		version: '0.15.7',
		date: '2026-09-29',
		summary:
			'Run the whole test suite without Docker, against a throwaway Neon branch — so a coding agent in a container can prove its change before it ships — behind a safety check that refuses any database you didn’t explicitly name.',
		breaking: false,
		migrations: false,
		areas: ['config', 'db', 'docs'],
	},
	{
		version: '0.15.8',
		date: '2026-09-29',
		summary:
			'The kit keeps its own tests to itself: a copy never inherits the checks that only make sense in the kit, so your app can release on its own version numbers without its test suite objecting.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.16.0',
		date: '2026-09-30',
		summary:
			'One command, pnpm gate, is now every check an app has: the same gate before a commit, as its only CI job and in a coding sandbox, with app code proved to behave the same on the local and the deployed database driver.',
		breaking: true,
		migrations: false,
		areas: ['api', 'db', 'config', 'docs'],
	},
	{
		version: '0.16.1',
		date: '2026-10-04',
		summary:
			'Single sign-on only mode no longer signs people in on its own: the login page shows one Continue with button for your issuer, so signing in is always a click.',
		breaking: false,
		migrations: false,
		areas: ['ui', 'shared', 'docs'],
	},
	{
		version: '0.16.2',
		date: '2026-10-04',
		summary:
			'Your app numbers its own releases from day one: the rename starts it at 0.1.0 with an empty changelog, and the kit version it came from stays recorded for upgrades.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.16.3',
		date: '2026-10-05',
		summary:
			'Upgrades leave nothing for you to tidy: the kit writes its provenance file the way the linter wants it, so an upgraded app passes its own checks first time.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.17.0',
		date: '2026-10-05',
		summary:
			'Ship without waiting on the same checks twice: once an app’s code has passed, CI skips re-testing it, a version bump deploys on its parent’s green run, and production gets the exact build staging ran.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.17.1',
		date: '2026-10-05',
		summary:
			'Plugins bring their own packages: installing one adds the dependencies it declares, and upgrading it adds, re-ranges or removes them to match the new release.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.17.2',
		date: '2026-10-06',
		summary:
			'CI waits on one runner, not two: the “already verified” check is now a step of the gate, a failed bundle upload no longer turns a live staging deploy red, and old release drafts are tidied away.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.17.3',
		date: '2026-10-06',
		summary:
			'Tests stop timing out on slow machines: set TEST_LATENCY_FACTOR and every test, hook and teardown limit scales up — never down — so a coding sandbox running one test by hand gets the time it needs.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.17.4',
		date: '2026-10-06',
		summary:
			'Setup gets lighter in a coding sandbox: the bootstrap can skip steps it doesn’t need, --offline stops asking wrangler anything, and installs no longer download cloudflared until the first tunnel needs it.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs', 'scripts'],
	},
	{
		version: '0.17.5',
		date: '2026-10-06',
		summary:
			'A dropped Neon connection no longer takes the whole process down — the query fails and you retry it — and setting up database roles now waits for a fresh database instead of failing on its first connection.',
		breaking: false,
		migrations: false,
		areas: ['db', 'config'],
	},
	{
		version: '0.17.6',
		date: '2026-10-06',
		summary:
			'The test suite now passes inside a coding sandbox’s ship gate: the bootstrap tests run as root, and the Neon relay test helper speaks TLS, so it reaches a remote Neon branch as well as your local Postgres.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.17.7',
		date: '2026-10-06',
		summary:
			'Installing a plugin works in a freshly renamed app again: it checks a plugin’s minimum kit version against the kit release your app came from, not your app’s own 0.1.0.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.17.8',
		date: '2026-10-06',
		summary:
			'Wrangler moves up to 4.147, whose smaller CLI starts wrangler dev answering sooner and no longer calls GitHub when telemetry is off; your tomls don’t change.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.18.0',
		date: '2026-10-11',
		summary:
			'A launch.kit.json contract describes how Launch scaffolds, develops, gates, ships and upgrades an app from the kit, and a conformance check runs in the kit and in every renamed copy.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.18.1',
		date: '2026-10-11',
		summary:
			'The kit check now accepts a copy Launch has already provisioned with real KV ids, so a launched app passes its own gate without editing its tomls.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.19.0',
		date: '2026-10-12',
		summary:
			'Agents can ask typed questions with ctx.decide and branch in code on the answer and its confidence: TypeSafe Jev answers with calibrated probabilities as a new Decisions provider, every decision is recorded per run, and a triage-research example shows the pattern. Keyword search also stops tripping over the filler words in a question.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'config', 'docs'],
	},
	{
		version: '0.20.0',
		date: '2026-10-13',
		summary:
			'Claude 5.x and GPT-6 work out of the box: each request now follows the model’s own rules for thinking, sampling and forced tools, OpenAI runs on the Responses API so tool calls work on every GPT-6 model, the defaults move to Claude Haiku 5.5 and GPT-6 Luna, and the cost estimates are corrected (Opus 4.5 to 4.8 were showing three times their real price).',
		breaking: true,
		migrations: false,
		areas: ['api', 'shared', 'ui', 'docs'],
	},
	{
		version: '0.21.0',
		date: '2026-10-16',
		summary:
			'Agents can run at volume: many runs at once, batches of up to 100, fan-out inside a run, a usage row per model call with per-run budgets, and tool-loop policies that decide what happens when a run runs out. Plugin agents can ask people questions, and a replay script re-runs past runs against today’s code.',
		breaking: true,
		migrations: true,
		areas: ['db', 'api', 'shared', 'cli', 'config', 'ui', 'docs'],
	},
	{
		version: '0.22.0',
		date: '2026-10-24',
		summary:
			'Agents call their tools concurrently under a configurable cap, and plugins can receive inbound email: a new email handler slot routes messages sent to the app’s address to the plugin that claims them.',
		breaking: false,
		migrations: false,
		areas: ['api', 'shared', 'plugins'],
	},
	{
		version: '0.23.0',
		date: '2026-10-24',
		summary:
			'Plugins can start agent runs from jobs, scheduled tasks and inbound email, safely retried with an idempotency key; agents and tools get file storage; and documents whose converted text carries stray NUL bytes now index instead of failing.',
		breaking: false,
		migrations: false,
		areas: ['api', 'ui', 'docs'],
	},
	{
		version: '0.24.0',
		date: '2026-10-30',
		summary:
			'An app made from the kit starts clean: the rename removes the kit’s own release scripts, maintainer hooks, tests and pending notes, so an app’s gate only checks the app while upgrades keep working. Example agents can be deleted without touching a test, the example plugin goes fully dark with its flag off, and the source no longer carries the kit’s design history in its comments.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'docs'],
	},
	{
		version: '0.25.0',
		date: '2026-11-03',
		summary:
			'The kit moves to Node 26, React 19 and React Router 7, with zod 4, postgres.js 4, CASL 7 and the Anthropic API’s 2026-10-21 version, and every other dependency brought current. Its workflows pin each Action by commit and run with timeouts and read-only permissions, and the analytics plugin arrives at 3.8.1, where an organisation’s fact-table status shows only its own activity.',
		breaking: true,
		migrations: false,
		areas: ['cli', 'ci', 'config', 'scripts', 'docs', 'ui', 'shared', 'api', 'db'],
	},
	{
		version: '0.26.0',
		date: '2026-11-07',
		summary:
			'Organisations and roles can come from your identity provider: sign-in through an OIDC issuer such as Cognito creates and updates them from the id_token, identity events keep them in step, and a session can be capped. Plugins get an identity seam of their own, so one can sign people in, provision them, add a login button and require SSO for the email domains it has verified, in both tenancy modes.',
		breaking: false,
		migrations: true,
		areas: ['api', 'db', 'config', 'shared', 'ui', 'plugins', 'docs'],
	},
	{
		version: '0.27.0',
		date: '2026-11-08',
		summary:
			'A new rf-agent-docs skill checks the instructions a coding agent reads — every CLAUDE.md, rule and skill — for paths and commands that no longer exist, files too long to load whole and rules that contradict each other, then fixes them. Its first run split the two largest files into shorter ones beside the code they describe, and added the colour-contrast check the docs had always promised, which lifted two theme colours to WCAG AA.',
		breaking: false,
		migrations: false,
		areas: ['skills', 'ui'],
	},
	{
		version: '0.28.0',
		date: '2026-11-08',
		summary:
			'Analytics is now opt-in: a fresh copy of the kit starts with no plugins, and one command, /rf-plugin add analytics, adds the dashboards, the semantic layer and the fact tables when your app wants them. Apps that already have analytics keep it, and the kit’s own CI still installs it on every pull request, so it stays proven against each release.',
		breaking: false,
		migrations: false,
		areas: ['plugins', 'scripts', 'ci', 'docs'],
	},
	{
		version: '0.29.0',
		date: '2026-11-09',
		summary:
			'A hardening round across roles, sign-in, API key scopes and agent budgets. Sign-in moves to openid-client, and traces no longer keep prompts unless you opt in.',
		breaking: true,
		migrations: true,
		areas: ['api', 'ui', 'shared', 'db', 'cli', 'config', 'docs', 'scripts', 'plugins'],
	},
	{
		version: '0.30.0',
		date: '2026-11-10',
		summary:
			'A plugin can now serve whole public websites on their own domains from the same Worker as your app, each with a strict content security policy, forms, caching and multi-host provisioning. Plugins also get a full-screen workspace page tier, and the default Workers AI model stops dropping one forced tool call in eight. An app with no such plugin sees no routing change.',
		breaking: false,
		migrations: false,
		areas: ['api', 'ui', 'config', 'scripts', 'docs'],
	},
	{
		version: '0.31.0',
		date: '2026-11-10',
		summary:
			'Plugins can ship knowledge about the app itself, stored once for every organisation and always searchable, stream a chat of their own, add buttons to the top bar and list every page a reader may open. They can also install Claude Code hooks and seed files the developer then owns, which is what the new guide and global-search plugins are built on.',
		breaking: false,
		migrations: true,
		areas: ['api', 'ui', 'config', 'scripts', 'docs', 'db'],
	},
	{
		version: '0.32.0',
		date: '2026-11-10',
		summary:
			'Plugins can announce events, such as a note being created, and other plugins, your own code or an agent can react to each one, once per organisation and safely retried. An agent can be started by an event, or offered in a picker as something people can attach to it.',
		breaking: false,
		migrations: true,
		areas: ['api', 'ui', 'config', 'scripts', 'docs', 'db'],
	},
	{
		version: '0.32.1',
		date: '2026-11-10',
		summary:
			'Two fixes for plugins. A guide page found by chat no longer shows as a document card that led to a page it could not open, and an app with two plugins that announce events typechecks again.',
		breaking: false,
		migrations: false,
		areas: ['shared', 'ui', 'docs'],
	},
	{
		version: '0.32.2',
		date: '2026-11-10',
		summary:
			'A test fix only: one of the kit’s own UI tests no longer fails on slow CI runners, so plugin repositories that run the kit’s gate stay green.',
		breaking: false,
		migrations: false,
		areas: ['ui'],
	},
	{
		version: '0.33.0',
		date: '2026-11-10',
		summary:
			'Tools a plugin adds to chat or to an agent can now tell which links a person typed themselves, so the web-knowledge plugin reads a page you paste. Create organisation is offered only to people the server would let create one.',
		breaking: false,
		migrations: true,
		areas: ['ci', 'db', 'api', 'ui', 'shared'],
	},
	{
		version: '0.34.0',
		date: '2026-11-11',
		summary:
			'Suspending an organisation now also stops its agents and tells plugins, invitations and owner roles follow the rules on every path, API keys stay inside their own organisation, and Microsoft sign-in checks that an address belongs to the directory before trusting it.',
		breaking: false,
		migrations: true,
		areas: ['api', 'db', 'docs'],
	},
	{
		version: '0.35.0',
		date: '2026-11-11',
		summary:
			'Every copy can run the same security audit the kit is tested with: /rf-security, against a threat model you rewrite for your own app.',
		breaking: false,
		migrations: false,
		areas: ['docs', 'config'],
	},
	{
		version: '0.36.0',
		date: '2026-11-13',
		summary:
			'Provisioning an app with a public site now reaches a working production site on its own: zone routes instead of custom domains that could answer 403, production-only setups, deploys that really deploy, and an edge cache that starts fresh on every deploy. Go straight to 0.36.1: this release cannot be deployed.',
		breaking: false,
		migrations: false,
		areas: ['config', 'api', 'cli', 'docs'],
	},
	{
		version: '0.36.1',
		date: '2026-11-13',
		summary:
			'Apps on 0.36.0 can deploy again: a random id it made while loading, which Cloudflare refuses at upload, is now made on first use, a test loads the whole Worker the way the upload does, and an upgrade that stopped on conflicts finishes with --continue.',
		breaking: false,
		migrations: false,
		areas: ['api', 'tooling', 'docs'],
	},
	{
		version: '0.37.0',
		date: '2026-11-18',
		summary:
			'Your knowledge base can now pull typed facts out of documents, such as a customer’s fee, contact or renewal date, attach them to your own records, and flag what is unconfirmed or contradicted for a person to settle. It is off by default. Search is faster, measured, and stays consistent when you change embedding models.',
		breaking: false,
		migrations: true,
		areas: ['evals', 'docs', 'db', 'api', 'shared', 'ui', 'config', 'scripts'],
	},
	{
		version: '0.38.0',
		date: '2026-11-18',
		summary:
			'You can now browse the facts read from your documents: a Facts tab on every document and a Facts view across the knowledge base. Search gets a full-width page with filters. Fewer false alarms: a decision model now judges whether two readings name the same person, service or value, in any language.',
		breaking: false,
		migrations: true,
		areas: ['db', 'api', 'shared', 'ui', 'evals', 'docs', 'plugins'],
	},
	{
		version: '0.39.0',
		date: '2026-11-19',
		summary:
			'Agent runs now survive crashes, deploys and cancels. A retry picks up from the last model turn without re-billing it or re-running a finished tool, and a cancel stops the call in flight. Agents can pin a version, start child runs, and send an approval to named people with a deadline and a reminder. The Agents page lists one row per agent, with its last run and its runs, tokens, time and cost over 30 days, and each agent gets a page of its own.',
		breaking: true,
		migrations: true,
		areas: ['db', 'api', 'shared', 'config', 'cli', 'ui', 'tooling', 'docs'],
	},
	{
		version: '0.40.0',
		date: '2026-11-19',
		summary:
			'Knowledge facts now follow document visibility all the way through: what extraction is shown, the names an entity picks up, and what lookups and supersessions reveal. Only a fact’s reviewer or an admin can settle a conflict. An invitation stops admitting anyone once its issuer is blocked, and a suspended organisation’s queued work stops. Uploads are chunked in bounded time, and public security reports now carry counts only.',
		breaking: false,
		migrations: false,
		areas: ['api', 'docs', 'config', 'shared'],
	},
	{
		version: '0.41.0',
		date: '2026-11-20',
		summary:
			'An MCP server in core: Claude and ChatGPT connect to an organisation’s tools with OAuth, as the person who connects, with that person’s permissions and document visibility. It is off by default, and admins choose who may connect and which tools are offered. Chat, agents and MCP now share one tool list, so a plugin’s tools reach MCP clients with no extra wiring. Deleting a document now repairs the facts it touched. If you use the analytics plugin, upgrade it in the same sitting.',
		breaking: false,
		migrations: true,
		areas: ['api', 'config', 'db', 'shared', 'ui', 'docs'],
	},
	{
		version: '0.41.1',
		date: '2026-11-21',
		summary:
			'Fixes from a builder’s field report. Running without Workers AI no longer edits tracked files: the switch lives in .dev.vars, so an offline copy stays clean and upgrades without forcing. Kit upgrades now delete what the kit deleted, carry the example plugin along, and stage what they write. A freshly renamed copy passes the agent-docs check, test startup failures show the real error, and generating a migration tries it on a scratch database first. Offline copies: follow step 4 of the porting note before upgrading.',
		breaking: false,
		migrations: false,
		areas: ['config', 'db', 'docs'],
	},
	{
		version: '0.42.0',
		date: '2026-11-21',
		summary:
			'A new app now starts with one prompt: /rf-start detaches the clone, gets it running, then holds a design conversation with the app’s owner (/rf-design) that settles tenancy, roles, AI, stages and brand before any screen is built, and renders it as pages in their brand. pnpm plugin list --available shows the plugins that already exist. Setup handles Windows through WSL, plugins gain four seams (the API key id, guarded settings tabs, seed hooks and pnpm seed --feature), licence files are never rewritten by the rename or a plugin install, and type checking gets a 4 GB heap.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'docs', 'shared', 'ui'],
	},
	{
		version: '0.43.0',
		date: '2026-11-22',
		summary:
			'pnpm gate --changed gates only what your branch changed, so a one-line page change checks in about half the time, and the full gate itself runs about a third faster: TypeScript 7, shared test registries, and a copy no longer runs the kit’s own tooling tests.',
		breaking: false,
		migrations: false,
		areas: [],
	},
	{
		version: '0.44.0',
		date: '2026-11-22',
		summary:
			'Upgrades across many releases go smoother: the target release’s upgrader plans the jump, a patch that no longer applies is merged 3-way instead of rejected, plugin upgrades stop duplicating core edits, and plugins can add Home cards, embeddable responses and upload caps up to 50 MiB.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'ui', 'docs'],
	},
	{
		version: '0.44.1',
		date: '2026-11-22',
		summary:
			'Plugin repositories pass their CI against the newest kit again: a kit check that assumed the kit’s own test folder was present now follows it, and the release script stages the new porting note.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '0.45.0',
		date: '2026-11-26',
		summary:
			'A new default look (a warm ember palette and IBM Plex Sans), a redesigned Home, sign-in page and source links on answers; agent runs show every model call; knowledge gains contextual passages and command-line docs and facts; and a guard and a UI lint keep coding agents on the seams and off the AI-generated look. Existing apps are offered the new look, never switched to it.',
		breaking: false,
		migrations: true,
		areas: ['api', 'cli', 'db', 'shared', 'ui', 'plugins', 'config', 'docs'],
	},
	{
		version: '0.46.0',
		date: '2026-11-27',
		summary:
			'Files now upload straight to R2 through a URL the app signs, once you give it an R2 API token, so a large file never passes through the Worker; without a token they go through the Worker, up to 10 MB a file. Every upload is checked for permission, type and size before a byte moves, checked again once it lands, and belongs to the organisation and the person who started it. Plugins get upload targets of their own, and detach.sh now works on a clone with a long history. Upload calls in the app and the CLI change shape: the porting note has the steps.',
		breaking: true,
		migrations: true,
		areas: ['api', 'cli', 'db', 'shared', 'ui', 'plugins', 'config', 'docs'],
	},
	{
		version: '0.46.1',
		date: '2026-11-28',
		summary:
			'The tagline, sign-in art, logo and favicon are now settings, and the page title and description come from the app name and tagline. Upgrades get safer for copies that have drifted: an older copy is told to step through 0.44.1 first, the bundled example plugin catches up, the kit’s own links stay pointed at the kit, a customised look is never half restyled, and what the upgrade writes is formatted. Adopting the default look keeps your own CSS rules, plugin screens that post forms work again, and plugin upgrades, the dev database and the agent-docs check stop removing kit lines, moving ports you chose and flagging placeholder links.',
		breaking: false,
		migrations: false,
		areas: ['api', 'cli', 'db', 'shared', 'ui', 'plugins', 'config', 'docs', 'scripts'],
	},
	{
		version: '0.47.0',
		date: '2026-11-28',
		summary:
			'A second process goes into the app you already have, as an app domain beside its plugins, under one boundary check. Tools now say whether they can send data outside your organisation, plugins can release on their own version tags, every checkout tests on a database of its own, and the agent-run sweep runs hourly so an idle database can sleep.',
		breaking: false,
		migrations: true,
		areas: ['api', 'ui', 'cli', 'db', 'plugin', 'tooling', 'docs', 'config', 'scripts', 'plugins'],
	},
	{
		version: '0.48.0',
		date: '2026-11-28',
		summary:
			'Each domain and plugin can now have its own admins, be limited to chosen groups or switched off for one organisation, and carry its own spending caps, all from a new Settings, Domains screen. Until an admin sets any of it, nothing changes.',
		breaking: false,
		migrations: true,
		areas: ['api', 'config', 'docs', 'ui', 'db', 'shared', 'cli', 'plugin', 'scripts', 'plugins'],
	},
	{
		version: '0.49.0',
		date: '2026-11-28',
		summary:
			'Breaking: every tool must now say whether it can send data outside the organisation, and the upgrade asks you once per tool of your own. Agents become accountable: an audit record kept 190 days and exportable, autonomy tiers an admin can lower per agent or domain, an inventory of every unit’s agents and tools, and a kill switch that now reaches sign-in. Copies on 0.46.1 can jump here with the 0.47 to 0.49 roll-up.',
		breaking: true,
		migrations: true,
		areas: ['api', 'config', 'db', 'shared', 'cli', 'docs', 'ui', 'plugins'],
	},
	{
		version: '0.50.0',
		date: '2026-11-29',
		summary:
			'Plugins no longer edit your kit files. A plugin now declares what it needs from the dev server and the build (extra proxy paths, module aliases, site hosts, its own build or watch process) in its manifest, and the kit reads it. A plugin still on the old way of writing lines into your files is refused, and pnpm plugin upgrade moves you to its new release and takes the old lines out. Analytics 3.17.0 and sites 0.13.0 are the first releases on it.',
		breaking: false,
		migrations: false,
		areas: ['config', 'ui', 'docs', 'plugins'],
	},
	{
		version: '0.51.0',
		date: '2026-11-30',
		summary:
			'An agent that reads your documents and can reach the web can no longer be steered into sending them out. A tool that fetches pages only requests a URL you wrote or a search returned, and asks you first for any other; a tool that sends data out with nothing to answer for it is refused. Your organisation’s autonomy limits now reach chat and connected apps too, prompts and a domain’s documents follow who may open that domain, and success messages show where you made the change instead of as toasts.',
		breaking: true,
		migrations: true,
		areas: ['api', 'shared', 'docs', 'ui', 'plugins', 'cli'],
	},
	{
		version: '0.51.1',
		date: '2026-11-30',
		summary:
			'Upgrading an older app takes much less hand work. Files that differ from the kit only in formatting now merge cleanly, an app with its own colours and fonts keeps them, and the first plan takes seconds rather than minutes. The sign-in page can also drop its side panel and show the form alone, for an app with no artwork of its own.',
		breaking: false,
		migrations: false,
		areas: ['shared', 'ui', 'config', 'docs', 'scripts'],
	},
	{
		version: '0.51.2',
		date: '2026-11-30',
		summary:
			'Upgrading an older app needs fewer fixes by hand: generated files are rebuilt for your app instead of failing to apply, a missing example-plugin file is added, and the database check now catches an index a migration would silently drop.',
		breaking: false,
		migrations: false,
		areas: ['db', 'scripts'],
	},
	{
		version: '0.51.3',
		date: '2026-12-01',
		summary:
			'A first deploy works again: the notifications Durable Object is created with SQLite storage, which Cloudflare now requires, and provisioning accepts a Neon organisation API key. Styles and hot reload also cover every app domain’s pages.',
		breaking: false,
		migrations: false,
		areas: ['ui', 'config', 'docs'],
	},
	{
		version: '0.51.4',
		date: '2026-12-01',
		summary:
			'Upgrades behave better: example entries you removed stay removed, the last step is always the same command, and notes about the kit’s own tooling no longer land in your app as rejected patches.',
		breaking: false,
		migrations: false,
		areas: ['docs', 'config'],
	},
	{
		version: '0.52.0',
		date: '2026-12-01',
		summary:
			'Your app can send its email through Cloudflare Email Sending instead of Resend: one setting picks the sender, Cloudflare needs no API key, and an existing app keeps Resend until you change it. Email subjects are now always a single line, and an organisation name no longer accepts line breaks or other control characters.',
		breaking: false,
		migrations: false,
		areas: ['api', 'config', 'docs', 'shared'],
	},
	{
		version: '0.52.1',
		date: '2026-12-02',
		summary:
			'Sign-in with Google works again. Since 0.29.0 every Google sign-in failed at the last step with an invalid_client error, because of how the app sent its client id and secret; they now go in the form Google accepts.',
		breaking: false,
		migrations: false,
		areas: ['api', 'docs'],
	},
	{
		version: '0.52.2',
		date: '2026-12-03',
		summary:
			'Upgrading a plugin you have not edited now just works: no reject files, and files a release dropped are removed for you. Installing the analytics plugin now schedules its hourly refresh, which earlier installs could silently miss; the next plugin upgrade or provision repairs them.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs'],
	},
	{
		version: '0.52.3',
		date: '2026-12-03',
		summary:
			'Prepares apps on 0.x for kit 1.0, which will be reached by replanting an app onto it, not by upgrading. The upgrade command now stays on the 0.x line and refuses to cross to 1.0, and the update notice only offers 0.x releases.',
		breaking: false,
		migrations: false,
		areas: ['docs'],
	},
	{
		version: '0.52.4',
		date: '2026-12-05',
		summary:
			'A list page or a webhook to a mount’s own path now runs sign-in, access checks and rate limits once, not twice, so each request costs less and counts once.',
		breaking: false,
		migrations: false,
		areas: ['api'],
	},
]

/** Newest first — the order the changelog reads in. */
export const RELEASES_NEWEST_FIRST = [...RELEASES].reverse()

export const LATEST_RELEASE = RELEASES_NEWEST_FIRST[0]
