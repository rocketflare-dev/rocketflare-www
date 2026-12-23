/**
 * The Capabilities section: every page under /capabilities/, in the order the
 * index and the sidebar present them — `CONCEPT_COUNT` of them, and every page
 * that says how many derives it from here. Each has its own page at `path`
 * (`/capabilities/<slug>/`; the Integrations pages nest under
 * `/capabilities/integrations/`); `anchor` points at the matching section of
 * docs/CONCEPTS.md on GitHub for the full reference.
 *
 * The section was /concepts/ and /integrations/ until they merged:
 * worker/index.ts 301s every old path (and its .md twin) here.
 *
 * `tone` selects an accent from the palette in BaseLayout.
 */
export interface Concept {
	/** The path under /capabilities/, e.g. `tenancy` or `integrations/services`. */
	slug: string
	/** `/capabilities/<slug>/`, worked out below: never typed. */
	path: string
	/** Its place in the display order (groups in `CONCEPT_GROUPS` order, then array order), worked out below: never typed. */
	num: string
	title: string
	/** One line, used on the index grid and as the page's lead. */
	blurb: string
	tone: 'blue' | 'purple' | 'orange' | 'cyan' | 'red' | 'green' | 'yellow'
	icon: string
	/**
	 * Section anchor in docs/CONCEPTS.md; empty when the page has no counterpart there.
	 * `scripts/sync-security.mjs` maps each anchor to this page, so one anchor belongs to one page.
	 */
	anchor: string
	/** The reference link's anchor when the page shares another page's section (sync-security ignores it). */
	referenceAnchor?: string
	/** The <title>, when it should say more than `title` (otherwise `${title} — Rocketflare`). */
	seoTitle?: string
	/** The meta description, when it should say more than `blurb`. */
	seoDescription?: string
	/** Which heading the index files it under; order inside a group is the array order. */
	group: ConceptGroupKey
}

export type ConceptGroupKey = 'building' | 'access' | 'runtime' | 'ai' | 'integrations'

export interface ConceptGroup {
	key: ConceptGroupKey
	title: string
	/** One line under the heading on the index. */
	lede: string
}

/** The headings on /capabilities/ and in its sidebar, in display order. */
export const CONCEPT_GROUPS: ConceptGroup[] = [
	{
		key: 'building',
		title: 'Building on the kit',
		lede: 'How you work with it — a coding agent, the map, domains, plugins and taking each release.',
	},
	{
		key: 'access',
		title: 'Organisations and access',
		lede: 'Who is in which organisation, how they sign in, and who has a feature yet.',
	},
	{
		key: 'runtime',
		title: 'Runtime',
		lede: 'The shape of the running app — the API, the database, background work, mail, files, the UI, contracts, the CLI and deployment.',
	},
	{
		key: 'ai',
		title: 'AI and data',
		lede: 'Chat, agents, knowledge and search, tracing and evals, an MCP server for AI clients, analytics, and the AI foundations under them.',
	},
	{
		key: 'integrations',
		title: 'Integrations',
		lede: 'Connections to the services your customers already use: what each kind does, and how to build one.',
	},
]


/** Every concept, grouped by `group`; the order inside a group is the order here. */
const ENTRIES: Omit<Concept, 'num' | 'path'>[] = [
	{
		slug: 'agent-first',
		title: 'Agent-first by design',
		blurb: 'Built to be worked on by a coding agent: the rules, the per-directory guides and the test gate are the interface it reads and the check it cannot skip.',
		tone: 'orange',
		icon: 'robot',
		anchor: '',
		group: 'building',
	},
	{
		slug: 'building',
		title: 'Building with the map',
		blurb: 'A build is driven by a command, not a long prompt: your rules numbered in your words, fixed phases each with a check, helper agents on briefs, and done only when every rule has a test.',
		tone: 'purple',
		icon: 'map',
		anchor: '13-the-kit-and-the-app',
		group: 'building',
	},
	{
		slug: 'domains',
		title: 'App domains',
		blurb: 'A second process goes into the app you already have, as a domain beside its plugins: the same slots and namespaces, one line per list, and one boundary check over both.',
		tone: 'blue',
		icon: 'layers',
		anchor: '20-app-domains',
		group: 'building',
	},
	{
		slug: 'plugins',
		title: 'Plugins',
		blurb: 'A capability is a git repository copied into your app as a package, not installed from npm — it lands as ordinary source, reaches the app through one line per barrel, and one command takes it back out.',
		tone: 'cyan',
		icon: 'puzzle',
		anchor: '16-plugins',
		group: 'building',
	},
	{
		slug: 'upgrading',
		title: 'Owning and upgrading',
		blurb: 'The whole kit arrives as source in your repository. Change any of it, send improvements back, and take each release as a git-style merge from the one you are on.',
		tone: 'orange',
		icon: 'layers',
		anchor: '13-the-kit-and-the-app',
		group: 'building',
	},
	{
		slug: 'tenancy',
		title: 'Tenancy and access',
		blurb: 'Every row belongs to an organisation, and one schema serves a single tenant or a thousand — changing modes needs no migration.',
		tone: 'blue',
		icon: 'building',
		anchor: '1-tenancy',
		group: 'access',
	},
	{
		slug: 'auth',
		title: 'Authentication',
		blurb: 'Sign in with nothing configured: magic links, Google or Microsoft, your own OIDC identity provider — which can also own organisations and roles — and API keys, all over sessions stored as database rows. Plugins can add sign-in of their own.',
		tone: 'purple',
		icon: 'key',
		anchor: '2-auth',
		group: 'access',
	},
	{
		slug: 'feature-flags',
		title: 'Feature flags',
		blurb: 'Ship a surface to production dark, then turn it on for one customer at a time — a percentage or an override, with no redeploy.',
		tone: 'yellow',
		icon: 'gauge',
		anchor: '15-feature-flags',
		group: 'access',
	},
	{
		slug: 'api',
		title: 'The API shell',
		blurb: 'One Worker runs one Hono app with one validated config, and every middleware sits where it does for a stated reason.',
		tone: 'cyan',
		icon: 'layers',
		anchor: '3-api-shell',
		group: 'runtime',
	},
	{
		slug: 'database',
		title: 'Database',
		blurb: 'Postgres through one driver and one client per request, with row-level security already wired and waiting to be switched on.',
		tone: 'green',
		icon: 'database',
		anchor: '4-database',
		group: 'runtime',
	},
	{
		slug: 'background-work',
		title: 'Background work and realtime',
		blurb: 'Long work never runs inside a request — it goes to a queue or a durable workflow, and the WebSocket only tells the browser to look again.',
		tone: 'orange',
		icon: 'bolt',
		anchor: '5-background-work-and-realtime',
		group: 'runtime',
	},
	{
		slug: 'email-and-files',
		title: 'Email and file storage',
		blurb: 'Mail that logs instead of failing when no provider is set, and file storage on R2 behind a small interface with a table in front of it.',
		tone: 'red',
		icon: 'inbox',
		anchor: '6-email-and-storage',
		group: 'runtime',
	},
	{
		slug: 'ui',
		title: 'The UI shell',
		blurb: 'A React shell with design tokens instead of colours, one guard for pages and navigation alike, and a data layer that never shadows the server.',
		tone: 'purple',
		icon: 'window',
		anchor: '7-ui-shell',
		group: 'runtime',
	},
	{
		slug: 'contracts',
		title: 'Shared contracts',
		blurb: 'Zod contracts the API validates with and the UI and CLI parse with — the kit’s in one package, your app’s in another, no build step, so the three can never drift.',
		tone: 'cyan',
		icon: 'link',
		anchor: '12-shared-package',
		group: 'runtime',
	},
	{
		slug: 'cli',
		title: 'The CLI',
		blurb: 'A browser sign-in that ends with a tenant API key on your machine, and commands that parse the server’s own schemas.',
		tone: 'yellow',
		icon: 'terminal',
		anchor: '11-cli',
		group: 'runtime',
	},
	{
		slug: 'deployment',
		title: 'Deployment',
		blurb: 'Staging and production as two wrangler files a test keeps identical, and a release you ship by pushing a tag.',
		tone: 'blue',
		icon: 'cloud',
		anchor: '10-deployment',
		group: 'runtime',
	},
	// The AI pages were one page, /capabilities/ai/ (was /concepts/ai/), until they split: worker/index.ts
	// 301s it to Chat. Each shares the CONCEPTS.md §9 section; AI foundations owns its anchor.
	{
		slug: 'chat',
		title: 'Chat',
		blurb: 'Ask a question and watch the answer stream in, from the organisation’s own documents; threads are saved and private to the person who started them.',
		tone: 'red',
		icon: 'message',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'agents',
		title: 'Agents',
		blurb: 'Whole tasks run in the background as durable workflows you can watch, pause for a person, run at volume within budgets, and leave an audit record.',
		tone: 'purple',
		icon: 'robot',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'knowledge',
		title: 'Knowledge and search',
		blurb: 'Uploaded documents become searchable by meaning and by exact words within seconds, for people and for every agent.',
		tone: 'green',
		icon: 'search',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'tracing',
		title: 'Tracing',
		blurb: 'Every chat turn, agent run and AI job as a tree of spans, readable in the app, from a terminal or in any OpenTelemetry backend.',
		tone: 'blue',
		icon: 'layers',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'evals',
		title: 'Evals',
		blurb: 'Suites of cases run against the real code, scored by checks and judges, so a prompt or model change that makes answers worse fails.',
		tone: 'yellow',
		icon: 'gauge',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'mcp',
		title: 'The MCP server',
		blurb: 'Claude and ChatGPT connect to an organisation’s tools as the person who signs in, with that person’s role and permissions — off until an admin turns it on, signed in through the app’s own OAuth server.',
		tone: 'purple',
		icon: 'server',
		anchor: '19-mcp-server',
		group: 'ai',
	},
	{
		slug: 'analytics',
		title: 'Analytics and dashboards',
		blurb: 'Dashboards over a semantic layer that scopes every query to the tenant, fact tables rebuilt hourly, templates kept as code — a first-party plugin you add in one command.',
		tone: 'green',
		icon: 'chart',
		anchor: '8-analytics',
		group: 'ai',
	},
	{
		slug: 'ai-foundations',
		title: 'AI foundations',
		blurb: 'One resolver picks the model for every AI feature: Workers AI with no key at all, or Anthropic, OpenAI and compatible providers, with prompts in code and every call priced.',
		tone: 'orange',
		icon: 'sparkles',
		anchor: '9-ai-layer',
		group: 'ai',
	},
	{
		// The overview of the Integrations group. Was /concepts/connectors/, then /concepts/integrations/
		// and /integrations/ (worker/index.ts 301s all three here).
		slug: 'integrations',
		title: 'Integrations',
		blurb: 'One way to connect any outside service. An admin or a person connects it from Settings, the kit seals the credential and pins every call to the vendor, and agents use it as the right person, with each call on the record.',
		tone: 'green',
		icon: 'plug',
		anchor: '17-integrations',
		group: 'integrations',
	},
	// The Integrations group's pages: their sidebar label is `title`, their card line `blurb`; the
	// longer <title> and description are what a search result shows. Each shares the overview's
	// CONCEPTS.md section through `referenceAnchor`, so sync-security keeps mapping §17 to the overview.
	{
		slug: 'integrations/services',
		title: 'Connect a service',
		blurb: 'A CRM, a calendar or an accounting package, connected with a key or a sign-in, for the organisation or for each person.',
		seoTitle: 'Connect a service — a CRM, a calendar or accounts, with the right person’s access',
		seoDescription:
			'Connect a service with an API key or a sign-in, for the organisation or for each person, through the vendor’s app or the organisation’s own, at a fixed address or one the admin enters. Its tools reach the assistant and agents, acting as the person who asked, and a broken connection says how to fix it.',
		tone: 'blue',
		icon: 'link',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/ai-tools',
		title: 'AI tool connections',
		blurb: 'An admin adds a vendor’s MCP server and decides, tool by tool, what the assistant may use without asking.',
		seoTitle: 'AI tool connections — add a vendor’s MCP server and choose what runs without asking',
		seoDescription:
			'An admin adds a vendor’s remote MCP server in Settings and sets each tool to Always allow, Needs approval or Off; read-only tools start allowed. The organisation’s setting sits over it, each person can make their own account stricter, and the client is tested with the official MCP conformance suite.',
		tone: 'purple',
		icon: 'robot',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/mcp-in-code',
		title: 'MCP in your own code',
		blurb: 'Call a vendor’s MCP tools from a workflow, or ship the vendor with the app and set approval per tool.',
		seoTitle: 'MCP in your own code — call a vendor’s MCP tools from a workflow, or ship the vendor',
		seoDescription:
			'Two ways a developer uses an MCP server: call its tools directly from a job, an event or a tool with no approval, or declare the vendor’s server as an integration the app ships, with approval set per tool. Both act as the right person and land on the same audit record.',
		tone: 'cyan',
		icon: 'terminal',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/webhooks-in',
		title: 'Updates from a service',
		blurb: 'A service tells the app when something changes, and an agent can start work on it straight away.',
		seoTitle: 'Updates from a service — inbound webhooks that start agent runs',
		seoDescription:
			'A service tells the app when something changes. Each delivery is verified (Standard Webhooks or the vendor’s own signature), deduplicated and turned into an event that can start an agent run, on one audit trail. Subscriptions renew themselves, secrets rotate, and an admin can Replay any delivery.',
		tone: 'orange',
		icon: 'inbox',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/webhooks-out',
		title: 'Sending to a service',
		blurb: 'The app tells another service when something happens, with a switch, a delivery log and Replay for the admin.',
		seoTitle: 'Sending to a service — outbound webhooks an admin switches on',
		seoDescription:
			'A developer declares what the app sends and when; an admin switches each one on or off. Deliveries are retried, turned off after repeated failures with a notice, kept in a log with Replay, and can go to a full incoming-webhook address such as Slack’s or Teams’.',
		tone: 'yellow',
		icon: 'bolt',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/approvals',
		title: 'Approvals in chat',
		blurb: 'Before the assistant changes anything in another system, the person sees what it will send and says yes or no.',
		seoTitle: 'Approvals in chat — the assistant asks before it changes another system',
		seoDescription:
			'When the assistant wants to use a tool that changes something, the person sees a card with what it will send, and Approve or Cancel. Approve checks the tool again and runs it once, as them; then the assistant carries on by itself.',
		tone: 'red',
		icon: 'message',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/build',
		title: 'Build an integration',
		blurb: 'The skill, the scaffold, a worked example and its tests.',
		seoTitle: 'Build an integration — the scaffold, a worked example and its tests',
		seoDescription:
			'Add an integration to a Rocketflare app: /rf-integrate compares the vendor’s MCP server with its API first, one command writes the declaration and a test that passes, the client pins every call and attaches the credential, and a fake vendor proves who each call ran as. A CRM with an API key worked through, Microsoft 365 as the OAuth example, webhooks both ways and MCP.',
		tone: 'green',
		icon: 'puzzle',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
]

/** Every page in display order, numbered as the sidebar and the index show it. */
export const CONCEPTS: Concept[] = CONCEPT_GROUPS.flatMap((g) => ENTRIES.filter((c) => c.group === g.key)).map(
	(c, i) => ({ ...c, num: String(i + 1).padStart(2, '0'), path: `/capabilities/${c.slug}/` }),
)

/** The concepts under one heading, in their numbered order. */
export const conceptsInGroup = (key: ConceptGroupKey) => CONCEPTS.filter((c) => c.group === key)

export const conceptBySlug = (slug: string) => CONCEPTS.find((c) => c.slug === slug)

/** How many concepts there are — use this, never a literal, in copy. */
export const CONCEPT_COUNT = CONCEPTS.length

const WORDS = [
	'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
	'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen',
	'nineteen', 'twenty',
]

/**
 * A small number as a word ("thirteen"), for prose that counts things. Past
 * twenty it falls back to digits — by then a word reads worse anyway.
 */
export function numberWord(n: number, opts: { capital?: boolean } = {}): string {
	const word = Number.isInteger(n) && n >= 0 && n < WORDS.length ? WORDS[n] : String(n)
	return opts.capital ? word.charAt(0).toUpperCase() + word.slice(1) : word
}
