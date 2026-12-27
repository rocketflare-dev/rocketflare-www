/**
 * The Guide: every page under /guide/, in the order the
 * index and the sidebar present them — `CONCEPT_COUNT` of them, and every page
 * that says how many derives it from here. Each has its own page at `path`
 * (`/guide/<slug>/`; the Integrations pages nest under
 * `/guide/integrations/`); `anchor` points at the matching section of
 * docs/CONCEPTS.md on GitHub for the full reference.
 *
 * The section was /concepts/ and /integrations/ until they merged:
 * worker/index.ts 301s every old path (and its .md twin) here.
 *
 * Titles and blurbs are written for someone who does not write code (docs/VOICE.md); the technical
 * search terms go in `seoTitle` and `seoDescription`.
 *
 * A page takes its colour from its group.
 */
export interface Concept {
	/** The path under /guide/, e.g. `tenancy` or `integrations/services`. */
	slug: string
	/** `/guide/<slug>/`, worked out below: never typed. */
	path: string
	title: string
	/** One line, used on the index grid and as the page's lead. */
	blurb: string
	/** Its group's, worked out below: never typed. */
	tone: ConceptGroup['tone']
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

export type ConceptGroupKey = 'start' | 'examples' | 'business' | 'people' | 'ai' | 'integrations' | 'developers'

export interface ConceptGroup {
	key: ConceptGroupKey
	title: string
	/** The group's colour (the palette in BaseLayout) and icon, in the nav, on its pages and on the index. */
	tone: 'blue' | 'purple' | 'orange' | 'cyan' | 'red' | 'green' | 'yellow'
	icon: string
	/** One line under the heading on the index. */
	lede: string
}

/** The headings on /guide/ and in its sidebar, in display order. */
export const CONCEPT_GROUPS: ConceptGroup[] = [
	{
		key: 'start',
		title: 'Get started',
		tone: 'blue',
		icon: 'compass',
		lede: 'How an app gets built, from the first idea to people using it, and how you keep it up to date.',
	},
	{
		key: 'examples',
		title: 'What people build',
		tone: 'yellow',
		icon: 'building',
		lede: 'Four common kinds of app, and how to tell whether Rocketflare suits yours.',
	},
	{
		key: 'business',
		title: 'Your business app',
		tone: 'orange',
		icon: 'rocket',
		lede: 'Your own records, rules and steps, with AI that can work on them, and the reports, email and background work that go with it.',
	},
	{
		key: 'ai',
		title: 'AI',
		tone: 'purple',
		icon: 'sparkles',
		lede: 'An assistant and agents that work with your own records and documents, and ways to keep an eye on them.',
	},
	{
		key: 'integrations',
		title: 'Integrations',
		tone: 'green',
		icon: 'plug',
		lede: 'Connect the other software you use. The last two pages are for developers.',
	},
	{
		key: 'people',
		title: 'People and access',
		tone: 'cyan',
		icon: 'users',
		lede: 'Who can get in, and what they can see and do once they’re there.',
	},
	{
		key: 'developers',
		title: 'For developers',
		tone: 'red',
		icon: 'terminal',
		lede: 'How the running app is put together. You can skip this group if you don’t write code.',
	},
]


/** Every concept, grouped by `group`; the order inside a group is the order here. */
const ENTRIES: Omit<Concept, 'tone' | 'path'>[] = [
	{
		slug: 'get-started',
		title: 'How to build with Rocketflare',
		blurb: 'You describe how your business works, agree a plan and try each piece as it’s built. You don’t need to write code yourself.',
		seoTitle: 'How to build with Rocketflare: from an idea to a live app',
		seoDescription:
			'How a business app gets built on Rocketflare: what to prepare, who does the building, how a plan becomes stages, what it costs and what happens after it goes live. Written for people who don’t code.',
		icon: 'map',
		anchor: '',
		referenceAnchor: '13-the-kit-and-the-app',
		group: 'start',
	},
	{
		slug: 'use-cases',
		title: 'Is it right for you?',
		blurb: 'The kinds of app people build on Rocketflare, when it’s a good fit and when to choose something else.',
		seoTitle: 'What people build with Rocketflare, and who it’s for',
		seoDescription:
			'Internal tools, AI-run processes, customer portals and data products: what businesses build on Rocketflare, when it’s a good fit and when to choose something else.',
		icon: 'compass',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'examples',
	},
	{
		slug: 'use-cases/internal-tool',
		title: 'A tool for your team',
		blurb: 'Replace the spreadsheet and the shared inbox with one app that works the way your team does, and let AI take some of the routine.',
		seoTitle: 'Build an internal tool for your team',
		seoDescription:
			'Build an internal tool with sign-in, roles, an activity record and background jobs already there. Start with the one spreadsheet that causes the most trouble.',
		icon: 'users',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'examples',
	},
	{
		slug: 'use-cases/ai-process',
		title: 'A process that AI runs',
		blurb: 'Let AI do the reading and checking in a routine job, and ask a person when there’s a decision to make.',
		seoTitle: 'Run a business process with AI agents and human approval',
		seoDescription:
			'AI agents that read, check and draft inside your own business process, with each person’s permissions, a record of every step and a human approval where it matters.',
		icon: 'robot',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'examples',
	},
	{
		slug: 'use-cases/customer-portal',
		title: 'A customer portal',
		blurb: 'Give each customer a private space for its people and documents, with an assistant that answers from them.',
		seoTitle: 'Build a customer portal with AI over each customer’s documents',
		seoDescription:
			'A multi-tenant customer portal: each customer has its own people, documents and AI assistant, kept apart from every other customer.',
		icon: 'globe',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'examples',
	},
	{
		slug: 'use-cases/data-product',
		title: 'A product built on numbers',
		blurb: 'Sell your customers their own figures: dashboards, charts they build themselves and answers in plain words.',
		seoTitle: 'Build an analytics product with a dashboard for every customer',
		seoDescription:
			'Customer-facing analytics on Rocketflare: define each measure once, give every customer its own dashboards, and let people explore the numbers themselves.',
		icon: 'chart',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'examples',
	},
	{
		slug: 'business-apps',
		title: 'Build any business app',
		blurb: 'Your own records, rules and steps, with an AI assistant and agents that can work on them. Sign-in and permissions are already there.',
		seoTitle: 'Build any business app: your own process on Rocketflare',
		seoDescription:
			'Build custom business software on Rocketflare: CRMs, approvals, bookings, case management, customer portals and SaaS products, with your own records, rules, events, jobs and AI agents.',
		icon: 'rocket',
		anchor: '',
		referenceAnchor: '20-app-domains',
		group: 'business',
	},
	{
		slug: 'your-data',
		title: 'Your data and records',
		blurb: 'Keep track of whatever your business deals with, from customers to vehicles, and decide who can see and change each kind of record.',
		seoTitle: 'Your data and records: custom business data in your own Postgres',
		seoDescription:
			'How a Rocketflare app stores your business records: real Postgres tables you own, permissions for each kind of record, a history of changes, reporting and access for AI.',
		icon: 'database',
		anchor: '',
		referenceAnchor: '4-database',
		group: 'business',
	},
	{
		slug: 'events-and-automation',
		title: 'When this happens, do that',
		blurb: 'Let one thing lead to the next: an approval sends the email, a schedule does the chasing, and a person is asked when it matters.',
		seoTitle: 'Events and automation: business workflows in your own app',
		seoDescription:
			'Automate a business process in a Rocketflare app: react to events, run work on a schedule, chain AI agents and stop for a person’s approval.',
		icon: 'bolt',
		anchor: '',
		referenceAnchor: '5-background-work-and-realtime',
		group: 'business',
	},
	{
		slug: 'domains',
		title: 'Adding another process',
		blurb: 'Start with expenses, add leave requests later. A second process goes into the same app and shares its people, sign-in and AI.',
		seoTitle: 'Adding another process: app domains in Rocketflare',
		seoDescription:
			'Add a second business process to the app you already have, as a domain that shares its organisations, roles, sign-in, knowledge and agents.',
		icon: 'layers',
		anchor: '20-app-domains',
		group: 'business',
	},
	{
		slug: 'tenancy',
		title: 'Organisations and roles',
		blurb: 'Run your app for one company or for many customers, each kept separate, and decide who can see and do what.',
		seoTitle: 'Organisations and roles: single-tenant or multi-tenant, with access control',
		seoDescription:
			'Run a Rocketflare app single-tenant for one company or multi-tenant for many customers. Roles, custom roles, CASL permission rules with conditions, groups that limit what people see, and how tenant isolation works underneath.',
		icon: 'building',
		anchor: '1-tenancy',
		group: 'people',
	},
	{
		slug: 'auth',
		title: 'Signing in',
		blurb: 'People sign in with an emailed link, Google, Microsoft or their company’s own login. The emailed link needs no setup while you build.',
		seoTitle: 'Signing in: magic links, Google, Microsoft and OIDC single sign-on',
		seoDescription:
			'How people sign in to a Rocketflare app: magic links, Google, Microsoft, any OIDC identity provider and API keys, with sessions you can end at any time.',
		icon: 'key',
		anchor: '2-auth',
		group: 'people',
	},
	// The AI pages were one page, /guide/ai/ (was /concepts/ai/), until they split: worker/index.ts
	// 301s it to Chat. Those with a `referenceAnchor` share the CONCEPTS.md §9 section; AI models and costs
	// owns its anchor.
	{
		slug: 'chat',
		title: 'Chat',
		blurb: 'Ask a question in plain English and get an answer from your organisation’s own documents, with the sources listed.',
		seoTitle: 'Chat: an AI assistant that answers from your own documents',
		seoDescription:
			'A private AI assistant for everyone in an organisation. It answers from your documents, lists its sources, and asks before it changes anything in another system.',
		icon: 'message',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'agents',
		title: 'Agents',
		blurb: 'Hand over a whole task. An agent works through it in the background, shows each step, and stops to ask when a decision is yours.',
		seoTitle: 'Agents: AI that works through a task and asks before it acts',
		seoDescription:
			'AI agents that carry out whole tasks in the background on durable workflows, with a timeline of every step, human approval, budgets and an audit record.',
		icon: 'robot',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'knowledge',
		title: 'Knowledge and search',
		blurb: 'Upload your documents once. People can search them by meaning or exact words, and so can the assistant and your agents.',
		seoTitle: 'Knowledge and search: find anything in your documents, by meaning or by words',
		seoDescription:
			'Upload PDFs, Word and Excel files or text and search them by meaning and by exact words. Chat and agents use the same hybrid search over the same documents.',
		icon: 'search',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'mcp',
		title: 'Use it from Claude and ChatGPT',
		blurb: 'Your people can connect Claude or ChatGPT to your app and work with it from there, with the same access they have in the app itself.',
		seoTitle: 'Use your app from Claude and ChatGPT: the built-in MCP server',
		seoDescription:
			'Rocketflare includes an MCP server. Claude and ChatGPT connect to an organisation as the person who signs in, with that person’s role and permissions, once an admin turns it on.',
		icon: 'server',
		anchor: '19-mcp-server',
		group: 'ai',
	},
	{
		slug: 'ai-foundations',
		title: 'AI models and costs',
		blurb: 'AI works from day one without a key. Add your own provider when you’re ready, choose the models, and see what each call cost.',
		seoTitle: 'AI models and costs: choose a provider and see what you spend',
		seoDescription:
			'AI features run on Workers AI with no key, or on Anthropic, OpenAI and compatible providers, for the whole app or for each organisation. How the model is chosen and how every call is priced.',
		icon: 'sparkles',
		anchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'tracing',
		title: 'See what the AI did',
		blurb: 'Follow an agent’s work step by step, see which documents a chat answer came from, and give your developer the full record when something goes wrong.',
		seoTitle: 'See what the AI did: tracing for chat and agents',
		seoDescription:
			'Every chat turn, agent run and AI job is recorded as a trace of model calls, tool calls and searches. Follow agent runs in the app, and read full traces from a terminal or in any OpenTelemetry backend.',
		icon: 'layers',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		slug: 'evals',
		title: 'Check the AI’s answers',
		blurb: 'Test the AI against questions you already know the answers to, so you find out before your users do when a change makes it worse.',
		seoTitle: 'Check the AI’s answers: evals for chat and agents',
		seoDescription:
			'Run suites of test questions against the real app, score the answers, and compare them with a baseline, so a prompt or model change that makes answers worse is caught.',
		icon: 'gauge',
		anchor: '',
		referenceAnchor: '9-ai-layer',
		group: 'ai',
	},
	{
		// The overview of the Integrations group. Was /concepts/connectors/, then /concepts/integrations/
		// and /integrations/ (worker/index.ts 301s all three here).
		slug: 'integrations',
		title: 'Integrations',
		blurb: 'Connect the other software you use, and see at a glance whether each connection is working.',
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
		blurb: 'Link a CRM, a calendar or an accounting package, either for the whole organisation or for each person.',
		seoTitle: 'Connect a service — a CRM, a calendar or accounts, with the right person’s access',
		seoDescription:
			'Connect a service with an API key or a sign-in, for the organisation or for each person, through the vendor’s app or the organisation’s own, at a fixed address or one the admin enters. An admin sets each tool to Always allow, Needs approval or Off, the assistant acts as the person who asked, and a broken connection says how to fix it.',
		icon: 'link',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/ai-tools',
		title: 'AI tool connections',
		blurb: 'Add another company’s AI tools and decide, one by one, which the assistant can use without asking you.',
		seoTitle: 'AI tool connections — add a vendor’s MCP server and choose what runs without asking',
		seoDescription:
			'An admin adds a vendor’s remote MCP server in Settings and sets each tool to Always allow, Needs approval or Off; read-only tools start allowed. Each person can choose for their own account, except for a tool the admin turned off, and the client is tested with the official MCP conformance suite.',
		icon: 'robot',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/approvals',
		title: 'Approvals in chat',
		blurb: 'Before the assistant changes anything in another system, you see what it’s about to send and choose yes or no.',
		seoTitle: 'Approvals in chat — the assistant asks before it changes another system',
		seoDescription:
			'When the assistant wants to use a tool that changes something, the person sees a card with what it will send, and Approve or Cancel. Approve checks the tool again and runs it once, as them; then the assistant carries on by itself.',
		icon: 'message',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/webhooks-in',
		title: 'Updates from a service',
		blurb: 'When something changes in another service, your app hears about it and an agent can start work straight away.',
		seoTitle: 'Updates from a service — inbound webhooks that start agent runs',
		seoDescription:
			'A service tells the app when something changes. Each delivery is verified (Standard Webhooks or the vendor’s own signature), deduplicated and turned into an event that can start an agent run, on one audit trail. Subscriptions renew themselves, secrets rotate, and an admin can Replay any delivery.',
		icon: 'inbox',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/webhooks-out',
		title: 'Sending to a service',
		blurb: 'Let other services know when something happens in your app, with a log of every message and a button to send it again.',
		seoTitle: 'Sending to a service — outbound webhooks an admin switches on',
		seoDescription:
			'A developer declares what the app sends and when; an admin switches each one on or off. Deliveries are retried, turned off after repeated failures with a notice, kept in a log with Replay, and can go to a full incoming-webhook address such as Slack’s or Teams’.',
		icon: 'bolt',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/mcp-in-code',
		title: 'MCP in your own code',
		blurb: 'For developers: call another company’s MCP tools from your own code, or include their server in your app.',
		seoTitle: 'MCP in your own code — call a vendor’s MCP tools from a workflow, or ship the vendor',
		seoDescription:
			'Two ways a developer uses an MCP server: call its tools directly from a job, an event or a tool with no approval, or declare the vendor’s server as an integration the app ships, with approval set per tool, which an admin can change. Both act as the right person and land on the same audit record.',
		icon: 'terminal',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'integrations/build',
		title: 'Build an integration',
		blurb: 'For developers: a worked example from the first command to a passing test.',
		seoTitle: 'Build an integration — the scaffold, a worked example and its tests',
		seoDescription:
			'Add an integration to a Rocketflare app: /rf-integrate compares the vendor’s MCP server with its API first, one command writes the declaration, its permission and a test that passes, in your app or in a plugin. The client pins every call and attaches the credential, and a fake vendor proves who each call ran as. A CRM with an API key worked through, Microsoft 365 as the OAuth example, webhooks both ways and MCP.',
		icon: 'puzzle',
		anchor: '',
		referenceAnchor: '17-integrations',
		group: 'integrations',
	},
	{
		slug: 'analytics',
		title: 'Reports and dashboards',
		blurb: 'See how the business is doing. Open a dashboard, build your own chart or ask a question in plain words. It comes as a plugin you add.',
		seoTitle: 'Reports and dashboards: analytics for every organisation in your app',
		seoDescription:
			'Dashboards and an Explore page over each organisation’s own data, from ready-made templates or built by hand. The Rocketflare analytics plugin, and the semantic layer underneath.',
		icon: 'chart',
		anchor: '8-analytics',
		group: 'business',
	},
	{
		slug: 'email-and-files',
		title: 'Email and files',
		blurb: 'Your app sends the emails it needs, such as sign-in links and invitations, and keeps each organisation’s uploads to itself.',
		seoTitle: 'Email and files: transactional email and file storage',
		seoDescription:
			'How a Rocketflare app sends email through Resend or Cloudflare and stores uploads on Cloudflare R2, with each organisation’s files kept separate.',
		icon: 'inbox',
		anchor: '6-email-and-storage',
		group: 'business',
	},
	{
		slug: 'background-work',
		title: 'Background jobs and live updates',
		blurb: 'Slow work carries on behind the scenes while people get on with something else, and pages update when it’s done.',
		seoTitle: 'Background jobs and live updates: queues, schedules and durable workflows',
		seoDescription:
			'How a Rocketflare app runs slow work in the background: a job queue, schedules and durable workflows that retry and can wait for a person, with realtime updates to open pages.',
		icon: 'bolt',
		anchor: '5-background-work-and-realtime',
		group: 'business',
	},
	{
		slug: 'feature-flags',
		title: 'Feature flags',
		blurb: 'Release something new to one customer first, then to everyone when you’re happy with it. You can turn it off again just as quickly.',
		seoTitle: 'Feature flags: release to one customer first',
		seoDescription:
			'Release a feature to production switched off, then turn it on for one organisation, a percentage or everyone, without deploying again.',
		icon: 'gauge',
		anchor: '15-feature-flags',
		group: 'business',
	},
	{
		slug: 'agent-first',
		title: 'Building with a coding agent',
		blurb: 'An AI can write most of your app. It gets clear instructions and tested foundations to work from, and automatic checks that catch many of its mistakes.',
		seoTitle: 'Building with a coding agent: a codebase set up for Claude Code',
		seoDescription:
			'Rocketflare is built to be worked on by a coding agent, with rules and guides placed where the agent reads them and a test gate it has to pass.',
		icon: 'robot',
		anchor: '',
		group: 'start',
	},
	// `building` and `upgrading` share an anchor, and sync-security keeps the last: leave upgrading after it.
	{
		slug: 'building',
		title: 'From rules to a working feature',
		blurb: 'Describe what you want as a list of rules. The build works through them in stages, and at the end each one has a test or a reason it wasn’t built.',
		seoTitle: 'From rules to a working feature: how a build is driven',
		seoDescription:
			'Describe a feature as numbered rules and a coding agent builds it in fixed phases, each with a check, until every rule has a test or a reason it wasn’t built.',
		icon: 'map',
		anchor: '13-the-kit-and-the-app',
		group: 'start',
	},
	{
		slug: 'plugins',
		title: 'Plugins',
		blurb: 'Add a ready-made feature without building it. You get its source code to read and change, and you can take it out again.',
		seoTitle: 'Plugins: ready-made features you own the code of',
		seoDescription:
			'A Rocketflare plugin is copied into your repository as source, connected with one command, and removable with another. How plugins are built, upgraded and kept separate.',
		icon: 'puzzle',
		anchor: '16-plugins',
		group: 'start',
	},
	{
		slug: 'upgrading',
		title: 'Owning and upgrading',
		blurb: 'The code is yours from day one. Change whatever you like and still take new releases when they come out.',
		seoTitle: 'Owning and upgrading: your code, with new releases merged in',
		seoDescription:
			'Every line of your Rocketflare app is in your own repository. Change any of it, and merge each new release with your edits kept.',
		icon: 'layers',
		anchor: '13-the-kit-and-the-app',
		group: 'start',
	},
	{
		slug: 'api',
		title: 'The API',
		blurb: 'How other software connects to your app, and how every request is checked before it’s answered.',
		seoTitle: 'The API: one Hono app on one Cloudflare Worker',
		seoDescription:
			'One Worker runs one Hono app with one validated config. The middleware order, the shape of every route, errors, lists and long-running work.',
		icon: 'layers',
		anchor: '3-api-shell',
		group: 'developers',
	},
	{
		slug: 'database',
		title: 'Database',
		blurb: 'Standard Postgres that you can move elsewhere, with every table tied to an organisation.',
		seoTitle: 'Database: Postgres, Drizzle and pgvector on Cloudflare Workers',
		seoDescription:
			'Postgres on Neon or through Hyperdrive, with Drizzle migrations, pgvector, tenant-scoped tables and row-level security enforced by default in multi-tenant apps.',
		icon: 'database',
		anchor: '4-database',
		group: 'developers',
	},
	{
		slug: 'ui',
		title: 'The user interface',
		blurb: 'The screens your app starts with, in your own brand, with a light and a dark theme.',
		seoTitle: 'The user interface: a React shell with design tokens',
		seoDescription:
			'The React shell in Rocketflare: design tokens for your brand, one guard for pages and navigation, and a data layer that follows the server.',
		icon: 'window',
		anchor: '7-ui-shell',
		group: 'developers',
	},
	{
		slug: 'contracts',
		title: 'Shared contracts',
		blurb: 'One definition of each request and response, used by the server, the browser and the command line.',
		seoTitle: 'Shared contracts: one set of Zod schemas for API, UI and CLI',
		seoDescription:
			'Zod schemas shared by the API, the browser and the CLI with no build step, split between the kit’s package and your app’s.',
		icon: 'link',
		anchor: '12-shared-package',
		group: 'developers',
	},
	{
		slug: 'cli',
		title: 'The command line',
		blurb: 'Look things up, start agents and run scripts from a terminal, with the same permissions you have in the app.',
		seoTitle: 'The command line: a CLI for your Rocketflare app',
		seoDescription:
			'A thin command-line client over the same API and schemas as the browser. Sign in through the browser and it stores an organisation API key on your machine.',
		icon: 'terminal',
		anchor: '11-cli',
		group: 'developers',
	},
	{
		slug: 'deployment',
		title: 'Deployment',
		blurb: 'Try each change on a test copy, then put it live. Both run in your own Cloudflare account.',
		seoTitle: 'Deployment: staging and production on Cloudflare Workers',
		seoDescription:
			'Staging and production as two wrangler files a test keeps alike, with releases shipped by tag, and where each kind of secret lives.',
		icon: 'cloud',
		anchor: '10-deployment',
		group: 'developers',
	},
]

/** Every page in display order, in its group's colour. */
export const CONCEPTS: Concept[] = CONCEPT_GROUPS.flatMap((g) =>
	ENTRIES.filter((c) => c.group === g.key).map((c) => ({ ...c, tone: g.tone, path: `/guide/${c.slug}/` })),
)

/** The concepts under one heading, in order. */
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
