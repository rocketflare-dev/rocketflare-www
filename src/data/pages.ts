/**
 * The site's top-level pages, in navigation order. Nav, Footer and llms.txt
 * are generated from this list so a page cannot be added without appearing
 * everywhere — and cannot be linked to before it exists (`ready`).
 *
 * `audience` records who a page is written for: `builder` (someone who wants
 * the product shipped), `engineer` (someone who wants to know how it works),
 * or `both`.
 */
/** The footer's columns, in order. `also` and the links outside this list are `Footer.astro`'s. */
export const FOOTER_GROUPS = {
	product: 'Explore',
	choosing: 'Before you start',
	also: 'Also from us',
	legal: 'Legal',
} as const
export type FooterGroup = keyof typeof FOOTER_GROUPS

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
	 * Whether the page appears in the top nav. Default true. The
	 * costs page and the install guide are set false: they are written for someone
	 * arriving from a search with a specific question, and are linked from the
	 * pages that raise that question. Putting all of them in the nav would
	 * double its length and bury the five links that suit a first visit.
	 * They are still in the sitemap and in llms.txt, which read this list.
	 */
	inNav?: boolean
	/**
	 * The footer column the page is in, or false for none. Every page says, so
	 * a new one is not forgotten. The footer carries more than the nav on
	 * purpose: it is where the pages a returning reader wants live (the
	 * changelog) and where a crawler finds everything.
	 */
	footer: FooterGroup | false
}

export const PAGES: SitePage[] = [
	{
		path: '/',
		footer: false,
		title: 'Rocketflare: build and own the app your business needs',
		nav: 'Home',
		description:
			'A free, open-source base for your own business app or SaaS product: sign-in, teams and permissions, an AI assistant and agents that work on your records, integrations and background jobs are already built.',
		audience: 'both',
		order: 0,
		ready: true,
	},
	{
		path: '/tour/',
		footer: 'product',
		title: 'Tour: see an app built on Rocketflare',
		nav: 'Tour',
		description:
			'Real screens from an app built on Rocketflare: a sales process, an AI assistant and agents that work on its records, connections to a CRM and a calendar, people and roles, and what the AI costs.',
		audience: 'builder',
		order: 1,
		ready: true,
	},
	{
		path: '/plugins/',
		footer: 'product',
		title: 'Plugins: ready-made additions for your app',
		nav: 'Plugins',
		description:
			'Ready-made additions for your app: dashboards, email, a user guide, single sign-on, Google, Microsoft 365, GitHub and more. What each one does, which releases it works with, and the one command that adds it.',
		audience: 'both',
		order: 6,
		ready: true,
	},
	{
		path: '/hosting/',
		footer: 'choosing',
		title: 'Hosting: run it in your own Cloudflare account, or let us run it',
		nav: 'Hosting',
		description:
			'Host your Rocketflare app in your own Cloudflare account, or have us run and maintain it for a monthly fee so it feels like SaaS. Our service is new: what we do, where we are with Cyber Essentials Plus, SOC 2 and ISO 27001, and how to talk to us.',
		audience: 'both',
		order: 6.2,
		ready: true,
	},
	{
		path: '/install/',
		footer: 'product',
		title: 'Install Rocketflare: every way to set it up',
		nav: 'Install',
		description:
			'Paste one prompt into Claude Code, Codex, OpenCode, Cursor or Pi and it gets Rocketflare running, designs your app with you and renames the kit to it. Or one command takes you from an empty folder to the kit running with demo data, no keys or config. Then deploy it with three accounts and one more command.',
		audience: 'both',
		order: 7,
		ready: true,
		inNav: false,
	},
	{
		path: '/guide/',
		footer: 'product',
		title: 'Guide: how to build a business app, and what it can do',
		nav: 'Guide',
		description:
			'How to build a business app with Rocketflare, what people make with it, and everything it comes with: organisations and roles, sign-in, an AI assistant and agents, integrations, dashboards, files and background jobs. Each page explains it in plain English first, with the technical detail for developers below.',
		audience: 'both',
		order: 4,
		ready: true,
	},
	{
		path: '/changelog/',
		footer: 'product',
		title: 'Changelog: every Rocketflare release',
		nav: 'Changelog',
		description:
			'What each release since 1.0 added, and the one command that merges it into an app you have already renamed and made your own.',
		audience: 'both',
		order: 8,
		ready: true,
		inNav: false,
	},
	{
		path: '/changelog/0x/',
		footer: false,
		title: 'Previous versions (0.x): every Rocketflare release before 1.0',
		nav: 'Previous versions (0.x)',
		description:
			'Every kit release from 0.1.0 to 0.52.4, each with its porting note, and how a 0.x app moves to 1.0: by replanting onto a fresh tree, not by upgrading.',
		audience: 'both',
		order: 8.5,
		ready: true,
		inNav: false,
	},
	{
		path: '/costs/',
		footer: 'choosing',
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
		footer: 'choosing',
		title: 'How Rocketflare compares: the alternatives, side by side',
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
		footer: false,
		title: 'Rocketflare vs Dust, Copilot Studio, n8n and Mastra',
		nav: 'vs agent platforms',
		description:
			'An alternative to Dust, Microsoft Copilot Studio and Fabric, n8n, Mastra, LangGraph, CrewAI and Relevance AI: an agentic business app you own and deploy as one unit, with agents, durable workflows with human approval, a knowledge base, the UI, users and an activity log in one repository.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/ai-app-builders/',
		footer: false,
		title: 'Rocketflare vs Lovable, Replit, Bolt, v0 and Base44',
		nav: 'vs AI app builders',
		description:
			'An alternative to Lovable, Replit, Bolt, v0 and Base44 for when a prototype has to become a product: build with Claude Code, Codex or Cursor on a tested multi-tenant foundation, in your own repository and your own cloud account.',
		audience: 'builder',
		order: 14,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/saas-starter-kits/',
		footer: false,
		title: 'Rocketflare vs ShipFast, Supastarter, Makerkit and SaaS Pegasus',
		nav: 'vs SaaS starter kits',
		description:
			'A free, MIT-licensed alternative to ShipFast, Supastarter, Makerkit and SaaS Pegasus: what each paid SaaS boilerplate includes, where Rocketflare goes further (tenancy, AI agents, licence terms) and where it does not (billing).',
		audience: 'both',
		order: 15,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/open-source-saas-starters/',
		footer: false,
		title: 'Rocketflare vs open-source SaaS starters: BoxyHQ, Open SaaS, T3',
		nav: 'vs open-source starters',
		description:
			'An alternative to the BoxyHQ SaaS Starter Kit, Open SaaS, the Next.js SaaS Starter, Epic Stack, Bullet Train, Better-T-Stack and create-t3-app: what each free starter gives you, how actively it is maintained, and what a whole app with tenancy, SSO and agents adds.',
		audience: 'engineer',
		order: 16,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/internal-tool-builders/',
		footer: false,
		title: 'Rocketflare vs Retool, Appsmith, Budibase and ToolJet',
		nav: 'vs internal tool builders',
		description:
			'An alternative to Retool, Appsmith, Budibase, ToolJet and Superblocks: an internal tool that is your own code, with no per-user bill, SSO included, and room to open it to customers later.',
		audience: 'builder',
		order: 17,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/backend-platforms/',
		footer: false,
		title: 'Rocketflare vs Supabase, Firebase, Convex and Appwrite',
		nav: 'vs backend platforms',
		description:
			'An alternative to Supabase, Firebase, Convex and Appwrite: a backend-as-a-service gives you the parts, Rocketflare gives you the app: organisations, roles and AI over a plain Postgres database you can move.',
		audience: 'engineer',
		order: 18,
		ready: true,
		inNav: false,
	},
	{
		path: '/compare/build-your-own/',
		footer: false,
		title: 'Build your own SaaS starter kit, or start from this',
		nav: 'vs building your own',
		description:
			'What an in-house platform or internal starter kit really costs to build and keep up, when writing it yourself is the right call, and what you give up by taking a copy of Rocketflare instead.',
		audience: 'both',
		order: 19,
		ready: true,
		inNav: false,
	},
	{
		path: '/security/',
		footer: 'choosing',
		title: 'Security: what the kit enforces, how it is audited, and what was fixed',
		nav: 'Security',
		description:
			'What every copy of Rocketflare enforces, the threat model behind it, the multi-agent audit it is tested with, how many findings released versions have fixed, and how to report a vulnerability privately.',
		audience: 'both',
		// After Plugins (6), so it is the last page link before Partners, which Nav.astro places last.
		order: 6.3,
		ready: true,
	},
	{
		path: '/security/threat-model/',
		footer: false,
		title: 'Threat model: what a security review of Rocketflare tries to break',
		nav: 'Threat model',
		description:
			'The kit’s own threat model: the assets, every actor from an anonymous visitor to a plugin with what each may and must not do, the trust boundaries, what is out of scope, and what a plugin author must prove.',
		audience: 'engineer',
		order: 13,
		ready: true,
		inNav: false,
	},
	{
		path: '/security/audit/',
		footer: false,
		title: 'Security audit: how /rf-security audits a Rocketflare app',
		nav: 'Security audit',
		description:
			'The audit that ships in every copy: its modes and what each costs, how hunters, verifiers, critics and reviewers work, the sandbox every proof runs in, where results go, and what a run does not prove.',
		audience: 'engineer',
		order: 13,
		ready: true,
		inNav: false,
	},
	{
		path: '/security/policy/',
		footer: false,
		title: 'Security policy: reporting a vulnerability in Rocketflare',
		nav: 'Security policy',
		description:
			'How security fixes reach a copy of the kit, and how to report a vulnerability privately rather than in a public issue.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
	},
	{
		path: '/security/track-record/',
		footer: false,
		title: 'Security track record: every audit run and what fixed what it found',
		nav: 'Track record',
		description:
			'Every published Rocketflare audit run, and one page per round of fixes with the number of findings each release fixed, by severity.',
		audience: 'both',
		order: 13,
		ready: true,
		inNav: false,
	},
	{
		path: '/houston/',
		footer: 'also',
		title: 'houston: open-source observability for any app, with a CLI your agent can use',
		nav: 'houston',
		description:
			'Logs, traces, metrics and errors from apps running anywhere, over OpenTelemetry, kept in your own Cloudflare account. Finds slow queries, prices your AI calls, alerts by email and Slack, and gives your coding agent a CLI to find a problem, fix it and check the fix. MIT.',
		audience: 'engineer',
		// A sibling product, not a kit page: in the footer and the sitemap, not the nav.
		order: 11.5,
		ready: true,
		inNav: false,
	},
	{
		path: '/license/',
		footer: 'legal',
		title: 'License terms: what is free, what is commercial, and why',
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
		footer: 'also',
		title: 'Rocketpod: Rocketflare for your own servers',
		nav: 'Rocketpod',
		description:
			'Can’t run on Cloudflare? Rocketpod is Rocketflare ported to one Node container over Postgres and an S3-compatible store, deployed with Compose, Helm or AWS ECS. It’s often a long way behind Rocketflare; if you need it brought up to date, raise an issue.',
		audience: 'engineer',
		// Footer only, after License terms (12): it is for the reader who has ruled Cloudflare out.
		order: 12.5,
		ready: true,
		inNav: false,
	},
	{
		path: '/partners/',
		footer: 'choosing',
		title: 'Partners: the companies that can build Rocketflare apps for you',
		nav: 'Partners',
		description:
			'Companies that build and run Rocketflare apps for their clients, with commercial plugins and support from the people who build the kit. Who our partners are, and how to become one.',
		audience: 'both',
		order: 6.1,
		ready: true,
	},
	{
		path: '/echo/',
		footer: 'also',
		title: 'Echo: a team chat app built with Rocketflare',
		nav: 'Echo',
		description:
			'Echo is a team chat app that keeps your team’s decisions, facts and answers, and brings them back when somebody asks. Connect your own tools, or open a channel to the public. Built with Rocketflare.',
		audience: 'both',
		// A sibling product, like houston: in the footer and the sitemap, not the nav.
		order: 11.4,
		ready: true,
		inNav: false,
	},
	{
		path: '/echo/privacy/',
		footer: 'legal',
		title: 'Echo privacy policy',
		nav: 'Echo privacy',
		description:
			'What Echo, the team chat service at echo.rocketflare.dev, keeps about you, who can read your messages, which companies handle them, how AI and Google data are used, and how to delete your account.',
		audience: 'both',
		// Legal pages for the Echo service we run: the footer only, last. They do not cover copies others run.
		order: 20,
		ready: true,
		inNav: false,
	},
	{
		path: '/echo/terms/',
		footer: 'legal',
		title: 'Echo terms of service',
		nav: 'Echo terms',
		description:
			'The terms for using Echo, the team chat service at echo.rocketflare.dev and its apps: who owns your content, what you may not do, how to report abuse, and what we are liable for.',
		audience: 'both',
		order: 20.1,
		ready: true,
		inNav: false,
	},
	{
		path: '/echo/delete-account/',
		footer: 'legal',
		title: 'Delete your Echo account',
		nav: 'Delete an Echo account',
		description:
			'How to have your Echo account and its data deleted, without needing the app: what to send, what we delete, what may stay, and how long it takes.',
		audience: 'both',
		order: 20.2,
		ready: true,
		inNav: false,
	},
]

/** The pages that appear in the nav and footer, in order — the home link is the logo. */
export const NAV_PAGES = PAGES.filter((p) => p.path !== '/' && p.inNav !== false).sort(
	(a, b) => a.order - b.order
)

/** One footer column's pages, in order. */
export const footerPages = (group: FooterGroup) =>
	PAGES.filter((p) => p.ready && p.footer === group).sort((a, b) => a.order - b.order)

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
