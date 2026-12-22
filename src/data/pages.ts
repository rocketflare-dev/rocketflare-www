/**
 * The site's top-level pages, in navigation order. Nav, Footer and llms.txt
 * are generated from this list so a page cannot be added without appearing
 * everywhere — and cannot be linked to before it exists (`ready`).
 *
 * `audience` records who a page is written for: `builder` (someone who wants
 * the product shipped), `engineer` (someone who wants to know how it works),
 * or `both`.
 */
export interface SitePage {
	/** Absolute path with a trailing slash, e.g. `/tour/`. */
	path: string
	/** The <title> / h1. */
	title: string
	/** The short label used in the nav and footer. */
	nav: string
	description: string
	audience: 'builder' | 'engineer' | 'both'
	/** Position in the nav, ascending. */
	order: number
	/**
	 * False while the page is only a placeholder. Placeholders still render
	 * (so no link 404s) but are `noindex` and left out of the sitemap.
	 */
	ready: boolean
	/**
	 * Whether the page appears in the top nav. Default true. The use
	 * cases and the costs page are set false: they are written for someone
	 * arriving from a search with a specific question, and are linked from the
	 * pages that raise that question. Putting all of them in the nav would
	 * double its length and bury the five links that suit a first visit.
	 * They are still in the sitemap and in llms.txt, which read this list.
	 */
	inNav?: boolean
	/**
	 * Whether the page appears in the footer. Default true. The footer carries
	 * more than the nav on purpose: it is where the pages a returning reader
	 * wants live (the changelog) and where a crawler finds everything.
	 */
	inFooter?: boolean
}

export const PAGES: SitePage[] = [
	{
		path: '/',
		title: 'Rocketflare — the open-source SaaS starter kit you copy and ship',
		nav: 'Home',
		description:
			'A free, open-source SaaS starter kit: sign-in, teams and permissions, an AI assistant over your documents, dashboards and background jobs are already built. Copy it, rename it, ship your product — running on your laptop in about two minutes.',
		audience: 'both',
		order: 0,
		ready: true,
	},
	{
		path: '/tour/',
		title: 'Tour — every screen you get on day one',
		nav: 'Tour',
		description:
			'See what is already built before you commit a weekend to it: sign-in, people and roles, chat, AI agents, document search, usage and the admin area — every screen, as it looks on the first run — and the dashboards you add as a plugin.',
		audience: 'builder',
		order: 1,
		ready: true,
	},
	{
		path: '/integrations/',
		title: 'Integrations — connect the services your customers already use',
		nav: 'Integrations',
		description:
			'Connect Microsoft 365, a CRM or any service with an API, add a vendor’s MCP server, receive updates from a service and send it the app’s own. Agents act as the right person, writes wait for a yes, credentials are sealed, every call is recorded, and a broken connection says how to fix it.',
		audience: 'both',
		// Between Concepts (5) and Plugins (6).
		order: 5.5,
		ready: true,
	},
	// The section's kinds of integration: reached from the overview's cards and the section's own
	// navigation (src/data/integrations.ts), in the sitemap and llms.txt, and out of the nav and the
	// footer like the other sub-pages of a section (compare, security).
	{
		path: '/integrations/services/',
		title: 'Connect a service — a CRM, a calendar or accounts, with the right person’s access',
		nav: 'Connect a service',
		description:
			'Connect a service with an API key or a sign-in, for the organisation or for each person, through the vendor’s app or the organisation’s own, at a fixed address or one the admin enters. Its tools reach the assistant and agents, acting as the person who asked, and a broken connection says how to fix it.',
		audience: 'both',
		order: 5.51,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/ai-tools/',
		title: 'AI tool connections — add a vendor’s MCP server and choose what runs without asking',
		nav: 'AI tool connections',
		description:
			'An admin adds a vendor’s remote MCP server in Settings and sets each tool to Always allow, Needs approval or Off; read-only tools start allowed. The organisation’s setting sits over it, each person can make their own account stricter, and the client is tested with the official MCP conformance suite.',
		audience: 'both',
		order: 5.52,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/mcp-in-code/',
		title: 'MCP in your own code — call a vendor’s MCP tools from a workflow, or ship the vendor',
		nav: 'MCP in your own code',
		description:
			'Two ways a developer uses an MCP server: call its tools directly from a job, an event or a tool with no approval, or declare the vendor’s server as an integration the app ships, with approval set per tool. Both act as the right person and land on the same audit record.',
		audience: 'engineer',
		order: 5.53,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/webhooks-in/',
		title: 'Updates from a service — inbound webhooks that start agent runs',
		nav: 'Updates from a service',
		description:
			'A service tells the app when something changes. Each delivery is verified (Standard Webhooks or the vendor’s own signature), deduplicated and turned into an event that can start an agent run, on one audit trail. Subscriptions renew themselves, secrets rotate, and an admin can Replay any delivery.',
		audience: 'both',
		order: 5.54,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/webhooks-out/',
		title: 'Sending to a service — outbound webhooks an admin switches on',
		nav: 'Sending to a service',
		description:
			'A developer declares what the app sends and when; an admin switches each one on or off. Deliveries are retried, turned off after repeated failures with a notice, kept in a log with Replay, and can go to a full incoming-webhook address such as Slack’s or Teams’.',
		audience: 'both',
		order: 5.55,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/approvals/',
		title: 'Approvals in chat — the assistant asks before it changes another system',
		nav: 'Approvals in chat',
		description:
			'When the assistant wants to use a tool that changes something, the person sees a card with what it will send, and Approve or Cancel. Approve checks the tool again and runs it once, as them; then the assistant carries on by itself.',
		audience: 'both',
		order: 5.56,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/integrations/build/',
		title: 'Build an integration — the scaffold, a worked example and its tests',
		nav: 'Build an integration',
		description:
			'Add an integration to a Rocketflare app: /rf-integrate compares the vendor’s MCP server with its API first, one command writes the declaration and a test that passes, the client pins every call and attaches the credential, and a fake vendor proves who each call ran as. A CRM with an API key worked through, Microsoft 365 as the OAuth example, webhooks both ways and MCP.',
		audience: 'engineer',
		order: 5.6,
		ready: true,
		inNav: false,
	},
	{
		path: '/plugins/',
		title: 'Plugins — capabilities you copy in, and take back out',
		nav: 'Plugins',
		description:
			'A Rocketflare plugin is a git repository copied into your app as a package, not installed from npm. The first-party catalogue: what each one adds, the kit releases it supports, and the one command that installs it.',
		audience: 'both',
		order: 6,
		ready: true,
	},
	{
		path: '/get-started/',
		title: 'Get started — one prompt to start your app',
		nav: 'Get started',
		description:
			'Paste one prompt into Claude Code and it gets Rocketflare running, designs your app with you and renames the kit to it. Or one command takes you from an empty folder to the kit running with demo data, no keys or config. Then deploy it with three accounts and one more command.',
		audience: 'both',
		order: 7,
		ready: true,
		inNav: false,
	},
	{
		path: '/who-is-it-for/',
		title: 'Who it’s for — B2B software, built to last',
		nav: "Who it's for",
		description:
			'Rocketflare is for software businesses use: an internal tool for your own business, or a platform you run where each customer company signs in to its own private space. AI at the core, not a per-user add-on; built by a partner and run by us if you want.',
		audience: 'both',
		order: 4,
		ready: true,
	},
	{
		path: '/concepts/',
		title: 'How it works — the parts of a multi-tenant SaaS, explained',
		nav: 'Concepts',
		description:
			'One short page per part of the app — teams, sign-in, files, background jobs, AI, dashboards — what it does, and the decision behind it. Written to be read before you build on it.',
		audience: 'engineer',
		order: 5,
		ready: true,
	},
	{
		path: '/changelog/',
		title: 'Changelog — every Rocketflare release',
		nav: 'Changelog',
		description:
			'What each release since 1.0 added, and the one command that merges it into an app you have already renamed and made your own — so starting from a kit does not mean falling behind it.',
		audience: 'both',
		order: 8,
		ready: true,
		inNav: false,
	},
	{
		path: '/changelog/0x/',
		title: 'Previous versions (0.x) — every Rocketflare release before 1.0',
		nav: 'Previous versions (0.x)',
		description:
			'Every kit release from 0.1.0 to 0.52.4, each with its porting note, and how a 0.x app moves to 1.0: by replanting onto a fresh tree, not by upgrading.',
		audience: 'both',
		order: 8.5,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/use-cases/internal-tool/',
		title: 'Build an internal tool without building the platform first',
		nav: 'Internal tools',
		description:
			'An operations tool your team opens every morning. Sign-in, roles, invitations, an audit trail and background jobs are already built and tested, so the first thing you write is a table that belongs to your business.',
		audience: 'builder',
		order: 9,
		ready: true,
		inFooter: false,
		inNav: false,
	},
	{
		path: '/use-cases/customer-portal/',
		title: 'A customer portal with AI over each customer’s documents',
		nav: 'Customer portals',
		description:
			'Every customer uploads their own documents, asks questions about them, and never sees anyone else’s. Upload, conversion, search, chat and citations are built in, and isolation is enforced by tests rather than by care.',
		audience: 'builder',
		order: 10,
		ready: true,
		inFooter: false,
		inNav: false,
	},
	{
		path: '/use-cases/analytics-product/',
		title: 'An analytics product where the numbers are the product',
		nav: 'Analytics products',
		description:
			'Dashboards per customer over their own data, a semantic layer so a measure is defined once, summary tables rebuilt on a schedule, and a query endpoint for the questions you did not anticipate.',
		audience: 'builder',
		order: 11,
		ready: true,
		inFooter: false,
		inNav: false,
	},
	{
		path: '/costs/',
		title: 'What it costs to run',
		nav: 'Costs',
		description:
			'Free on your laptop. Deployed, it starts small on a paid Cloudflare account and grows with use. The four lines on the bill, what makes them grow, and how to have us run the app for you.',
		audience: 'both',
		order: 2,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/',
		title: 'How Rocketflare compares — the alternatives, side by side',
		nav: 'Compare',
		description:
			'Rocketflare next to the other ways to get an AI-native business app: agent platforms like Dust, Copilot Studio and n8n, AI app builders like Lovable and Replit, SaaS starter kits, internal tool builders like Retool, backend platforms like Supabase, and building your own.',
		audience: 'both',
		order: 3,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/agentic-workflow-platforms/',
		title: 'Rocketflare vs Dust, Copilot Studio, n8n and Mastra',
		nav: 'vs agent platforms',
		description:
			'An alternative to Dust, Microsoft Copilot Studio and Fabric, n8n, Mastra, LangGraph, CrewAI and Relevance AI: an agentic business app you own and deploy as one unit — agents, durable workflows with human approval, a knowledge base, the UI, users and an activity log in one repository.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/ai-app-builders/',
		title: 'Rocketflare vs Lovable, Replit, Bolt, v0 and Base44',
		nav: 'vs AI app builders',
		description:
			'An alternative to Lovable, Replit, Bolt, v0 and Base44 for when a prototype has to become a product: build with Claude Code or Codex on a tested multi-tenant foundation, in your own repository and your own cloud account.',
		audience: 'builder',
		order: 14,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/saas-starter-kits/',
		title: 'Rocketflare vs ShipFast, Supastarter, Makerkit and SaaS Pegasus',
		nav: 'vs SaaS starter kits',
		description:
			'A free, MIT-licensed alternative to ShipFast, Supastarter, Makerkit and SaaS Pegasus: what each paid SaaS boilerplate includes, where Rocketflare goes further (tenancy, AI agents, licence terms) and where it does not (billing).',
		audience: 'both',
		order: 15,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/open-source-saas-starters/',
		title: 'Rocketflare vs open-source SaaS starters: BoxyHQ, Open SaaS, T3',
		nav: 'vs open-source starters',
		description:
			'An alternative to the BoxyHQ SaaS Starter Kit, Open SaaS, the Next.js SaaS Starter, Epic Stack, Bullet Train, Better-T-Stack and create-t3-app: what each free starter gives you, how actively it is maintained, and what a whole app with tenancy, SSO, agents and dashboards adds.',
		audience: 'engineer',
		order: 16,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/internal-tool-builders/',
		title: 'Rocketflare vs Retool, Appsmith, Budibase and ToolJet',
		nav: 'vs internal tool builders',
		description:
			'An alternative to Retool, Appsmith, Budibase, ToolJet and Superblocks: an internal tool that is your own code, with no per-user bill, SSO included, and room to open it to customers later.',
		audience: 'builder',
		order: 17,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/backend-platforms/',
		title: 'Rocketflare vs Supabase, Firebase, Convex and Appwrite',
		nav: 'vs backend platforms',
		description:
			'An alternative to Supabase, Firebase, Convex and Appwrite: a backend-as-a-service gives you the parts, Rocketflare gives you the app — organisations, roles, AI and dashboards over a plain Postgres database you can move.',
		audience: 'engineer',
		order: 18,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/compare/build-your-own/',
		title: 'Build your own SaaS starter kit, or start from this',
		nav: 'vs building your own',
		description:
			'What an in-house platform or internal starter kit really costs to build and keep up, when writing it yourself is the right call, and what you give up by taking a copy of Rocketflare instead.',
		audience: 'both',
		order: 19,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/security/',
		title: 'Security — what the kit enforces, how it is audited, and what was fixed',
		nav: 'Security',
		description:
			'What every copy of Rocketflare enforces by design, the threat model behind it, the multi-agent audit it is tested with, how many findings released versions have fixed, and how to report a vulnerability privately.',
		audience: 'both',
		// After Plugins (6), so it is the last page link before Partners, which Nav.astro places last.
		order: 6.5,
		ready: true,
	},
	{
		path: '/security/threat-model/',
		title: 'Threat model — what a security review of Rocketflare tries to break',
		nav: 'Threat model',
		description:
			'The kit’s own threat model: the assets, every actor from an anonymous visitor to a plugin with what each may and must not do, the trust boundaries, what is out of scope, and what a plugin author must prove.',
		audience: 'engineer',
		order: 13,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/security/audit/',
		title: 'Security audit — how /rf-security audits a Rocketflare app',
		nav: 'Security audit',
		description:
			'The audit that ships in every copy: its modes and what each costs, how hunters, verifiers, critics and reviewers work, the sandbox every proof runs in, where results go, and what a run does not prove.',
		audience: 'engineer',
		order: 13,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/security/policy/',
		title: 'Security policy — reporting a vulnerability in Rocketflare',
		nav: 'Security policy',
		description:
			'How security fixes reach a copy of the kit, and how to report a vulnerability privately rather than in a public issue.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/security/track-record/',
		title: 'Security track record — every audit run and what fixed what it found',
		nav: 'Track record',
		description:
			'Every published Rocketflare audit run, and one page per round of fixes with the number of findings each release fixed, by severity.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
		inFooter: false,
	},
	{
		path: '/houston/',
		title: 'houston — open-source logs, traces, metrics and alerts for Cloudflare Workers',
		nav: 'houston',
		description:
			'Logs, traces and metrics from your Workers over OpenTelemetry, stored as Iceberg tables on R2 in your own Cloudflare account. Dashboards, notebooks that answer questions with charts, search, a trace waterfall, live tail, monitors with email and Slack alerts, and a CLI your coding agent can use. MIT.',
		audience: 'engineer',
		// A sibling product, not a kit page: in the footer and the sitemap, not the nav.
		order: 11.5,
		ready: true,
		inNav: false,
	},
	{
		path: '/license/',
		title: 'License terms — what is free, what is commercial, and why',
		nav: 'License terms',
		description:
			'The kit and the public plugins are MIT: copy them, build on them, sell what you make. Launch is source-available, and partners can license closed-source commercial plugins and support. What each licence lets you do, in plain English, and why it is split this way.',
		audience: 'both',
		order: 12,
		ready: true,
		inNav: false,
	},
	{
		path: '/rocketpod/',
		title: 'Rocketpod — the same kit on Node, Postgres and S3',
		nav: 'Rocketpod',
		description:
			'Can’t run on Cloudflare? Rocketpod is Rocketflare ported to one Node container over Postgres and an S3-compatible store, deployed with Compose, Helm or AWS ECS. The same product and plugins, kept in step with every release.',
		audience: 'engineer',
		// Footer only, after License terms (12): it is for the reader who has ruled Cloudflare out.
		order: 12.5,
		ready: true,
		inNav: false,
	},
	{
		path: '/partners/',
		title: 'Partners — the companies that can build Rocketflare apps for you',
		nav: 'Partners',
		description:
			'Companies that build and run Rocketflare apps for their clients, with commercial plugins and support from the people who build the kit. Who our partners are, and how to become one.',
		audience: 'both',
		order: 2,
		ready: true,
	},
]

/** The pages that appear in the nav and footer, in order — the home link is the logo. */
export const NAV_PAGES = PAGES.filter((p) => p.path !== '/' && p.inNav !== false).sort(
	(a, b) => a.order - b.order
)

/** The footer's list, which is the nav's plus the pages demoted out of it. */
export const FOOTER_PAGES = PAGES.filter(
	(p) => p.path !== '/' && p.ready && p.inFooter !== false
).sort((a, b) => a.order - b.order)

export const pageByPath = (path: string) => PAGES.find((p) => p.path === path)

/**
 * Paths left out of the sitemap: every not-yet-ready page, plus `/og/` — the
 * 1200×630 template `public/og-image.png` is screenshotted from (noindex, not
 * in this registry so it never reaches the nav; see CLAUDE.md "The OG image") —
 * and `/launch/`, the Rocketflare Launch overview, shared by link only.
 */
export const SITEMAP_EXCLUDED_PATHS: string[] = [
	'/og/',
	'/launch/',
	...PAGES.filter((p) => !p.ready).map((p) => p.path),
]
