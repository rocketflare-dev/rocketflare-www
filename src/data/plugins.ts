/**
 * The first-party plugins, in catalogue order — one list that the catalogue
 * (/plugins/), the tour and the personas all read, so no plugin is described
 * twice in two places that can drift apart.
 *
 * A Rocketflare plugin is a git repository *copied into* an app as a workspace
 * package (`packages/plugin-<id>/`, its `plugin.json` beside its `package.json`),
 * never installed from a registry (see /guide/plugins/). So the version here
 * is the plugin's own release, `kit` is the range of kit releases its manifest
 * supports, and the install command is the repository URL at a tag.
 *
 * For a plugin in a public repository, the version, the tag that installs it and
 * `kit` are not written here: `npm run sync:plugins` reads them from the
 * repository's tags and the manifest at the latest one into
 * `plugin-releases.ts`, with the plugin's own changelog entries. Each plugin
 * has its own version and tag (`<id>-vX.Y.Z`); up to 3.14.0 they shared one.
 * Every other field is transcribed from the plugin's README — update them together.
 *
 * A commercial plugin (`availability: 'partners'`) lives in a private repository that partners
 * are given access to. It has no repository, changelog or README fields at all, so nothing here
 * can link to that repository, sync its README or print a public install command for it.
 */
import { PLUGIN_RELEASES, type PluginReleaseEntry } from './plugin-releases.ts'

/**
 * What /plugins/ groups the open-source catalogue by: the capability a plugin gives an app, so a
 * reader looking for "connect our accounting" finds FreeAgent beside Google, not by release
 * order. Each group's tone colours its icon chips.
 */
export const PLUGIN_GROUPS = [
	{ key: 'knowledge', title: 'Search and knowledge', lede: 'Help people and the assistant find things: across the app, on the web, and in a guide to the app itself.', tone: 'blue' },
	{ key: 'connect', title: 'Connect your other systems', lede: 'Bring in what already lives elsewhere: people’s own Google, Microsoft and GitHub accounts, your company’s Microsoft 365 directory, your accounting, inbound email.', tone: 'cyan' },
	{ key: 'insight', title: 'Insight and feedback', lede: 'See how the app is used and hear what people want from it next.', tone: 'orange' },
	{ key: 'build', title: 'Write your own', lede: 'The reference plugin ships inside the kit: one small, complete example of everything a plugin can add.', tone: 'green' },
] as const
export type PluginGroupKey = (typeof PLUGIN_GROUPS)[number]['key']

interface PluginBase {
	/** The id in `plugin.json`, the package folder's suffix (`packages/plugin-<id>/`), and the `#anchor` on /plugins/. */
	id: string
	/** The manifest's `label`. */
	label: string
	/** The manifest's `kit`: the semver range of kit releases it supports, e.g. `>=1.0.0 <2`. */
	kit: string
	/** The plugin's own latest release. */
	version: string
	/**
	 * Whether a fresh clone already has it: in the kit's `.rocketflare.json`
	 * `defaultPlugins`, so the bootstrap installs it (`installed`); shipped in
	 * the kit as one of its own packages (`vendored`); or not at all — you add it when you want
	 * it (`optional`).
	 */
	shipsAs: 'installed' | 'vendored' | 'optional'
	/** One sentence: what it is for. */
	summary: string
	/** What installing it adds, each `<strong>Label</strong>: one sentence`. */
	adds: string[]
	/** Plugin ids that must be installed first (the manifest's `requires.plugins`). */
	requires?: string[]
	/** The concept page that explains it, when it has one. */
	concept?: string
	/** The agent skills it installs into `.claude/skills/` (the manifest's `skills`). */
	skills?: string[]
	/**
	 * `false` when the manifest's `schema.tables` is empty: no migration to generate after install,
	 * so the page must not say there is one. Absent means it has tables.
	 */
	tables?: false
	/** The capability it is listed under on /plugins/ (a `PLUGIN_GROUPS` key). */
	group: PluginGroupKey
	/** Its glyph on the catalogue card: a name `ConceptIcon` draws. */
	icon: string
	/** Who built it, when that is not the Rocketflare team — credited on the card and the page. */
	contributedBy?: { name: string; url: string }
}

/** A plugin anyone can install from a public repository, MIT licensed. */
export interface PublicPlugin extends PluginBase {
	availability?: 'public'
	/** The repository the plugin is copied from. */
	repo: string
	/** Human form of the repo, for a link's text. */
	repoLabel: string
	/**
	 * Where the plugin sits inside its repository, when it is not the root of one. A repository may
	 * hold several plugins, each released under its own tag, so the install command needs the
	 * directory as well as the tag.
	 */
	subdir?: string
	/** The plugin's own changelog. */
	changelogUrl: string
	/**
	 * The git tag that installs `version`: `<id>-vX.Y.Z`, or a plain `X.Y.Z` for a plugin whose
	 * latest release is from before each plugin had its own tag. Absent means the tag is `version`.
	 */
	tag?: string
	/** Its releases, newest first, from the repository's changelog (`npm run sync:plugins`). */
	releases?: PluginReleaseEntry[]
	/** Its README or docs, when that is a different page from the repo root. */
	docsUrl?: string
	/**
	 * The plugin's README, repository-relative. `npm run sync:plugins` copies it into
	 * `src/content/plugins/<id>.md`, and /plugins/<id>/ renders it below the facts. Absent for a
	 * plugin with no README (the vendored one); the build fails when it is set and not synced.
	 */
	readme?: string
}

/**
 * A commercial plugin, available to Rocketflare partners only: proprietary, in a private
 * repository. The site names no repository for it — not its URL, not an install command — and
 * sends the reader to /partners/ instead.
 */
export interface PartnerPlugin extends PluginBase {
	availability: 'partners'
	/** The npm packages it adds to the app, `name version`. */
	dependencies?: string[]
	repo?: never
	repoLabel?: never
	subdir?: never
	changelogUrl?: never
	tag?: never
	releases?: never
	docsUrl?: never
	readme?: never
}

export type Plugin = PublicPlugin | PartnerPlugin

const PLUGINS_REPO = 'https://github.com/rocketflare-dev/rocketflare-plugins'

/** A public plugin's version, tag, `kit` range and changelog, as `npm run sync:plugins` last read them. */
function released(id: string) {
	const r = PLUGIN_RELEASES[id]
	if (!r) throw new Error(`plugins: no release synced for '${id}' — run \`npm run sync:plugins\``)
	return { version: r.version, tag: r.tag, kit: r.kit, releases: r.releases }
}

const KIT_REPO = 'https://github.com/rocketflare-dev/rocketflare'

export const PLUGINS: Plugin[] = [
	{
		id: 'analytics',
		group: 'insight',
		icon: 'chart',
		label: 'Analytics',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/analytics',
		...released('analytics'),
		shipsAs: 'optional',
		summary:
			'Dashboards and charts over your app’s own data, and a way to ask questions about it in plain words from Claude, ChatGPT or your agents.',
		adds: [
			'<strong>Dashboards</strong>: one row per dashboard, stored whole as JSON, with a unique slug per organisation and the option to restrict it to a group. A list page, a view page with inline editing and autosave, and an explore page.',
			'<strong>Templates</strong>: one ships, Organisation Overview, copied into every organisation when it is created and repaired lazily on every read, so a template added later still reaches the customers you already have.',
			'<strong>Cubes</strong>: <code>ActivityEvents</code>, <code>TenantActivityDaily</code>, <code>TenantUsers</code> and <code>Users</code>, served at <code>/cubejs-api</code>. Every cube scopes its own query by organisation.',
			'<strong>MCP tools</strong>: <code>analytics_discover</code>, <code>analytics_validate</code> and <code>analytics_load</code>, drizzle-cube\'s own tools offered read-only through the app\'s MCP server to Claude, ChatGPT and agent runs, with the reader\'s own scoping.',
			'<strong>Fact tables</strong>: <code>analytics_tenant_activity_daily_facts</code>, rebuilt one organisation at a time by an hourly schedule, in one transaction each.',
			'<strong>Permissions</strong>: a dashboard subject (admin and above manage, members read) and an analytics subject (every role reads; the query API is read-only by nature).',
			'<strong>Commands</strong>: <code>rocketflare analytics pages list</code>, <code>check-facts</code> (exit 1 when a table is stale) and <code>refresh-facts</code>.',
			'<strong>Four agent skills</strong>: <code>analytics</code> checks the plugin is healthy and routes; <code>analytics-cubes</code> adds measures, cubes and fact tables with the isolation test; <code>analytics-queries</code> queries the cubes and connects Claude or ChatGPT through the app\'s MCP server; <code>analytics-dashboards</code> builds, shares and templates dashboards.',
		],
		concept: 'analytics',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/analytics`,
		readme: 'plugins/analytics/README.md',
		skills: ['analytics', 'analytics-cubes', 'analytics-queries', 'analytics-dashboards'],
	},
	{
		id: 'web-knowledge',
		group: 'knowledge',
		icon: 'globe',
		label: 'Web knowledge',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/web-knowledge',
		...released('web-knowledge'),
		shipsAs: 'optional',
		summary:
			'Lets the assistant and your agents search the public web and read pages. An admin chooses a search provider and gives one key for the organisation.',
		adds: [
			'<strong>Web search in Settings → Integrations</strong>: an admin picks the provider, how many results a search may return, pastes the key and saves once. A wrong key is refused when it’s given.',
			'<strong>Five providers</strong>: Tavily, Brave Search, Exa, Serper and Firecrawl. Each organisation brings its own key, so the provider bills them rather than you. Changing provider deletes the old key.',
			'<strong>Two tools</strong>: <code>web_search</code> answers titles, addresses and snippets, and <code>web_fetch_page</code> reads one public page as text, a window at a time.',
			'<strong>A setting for each tool</strong>: Always allow, Needs approval or Off. Both start on Always allow. They work in chat, in agent runs and over your app’s own MCP server, except that a tool on Needs approval isn’t offered over MCP.',
			'<strong>Limits on what it may open</strong>: an address has to come from a person or from a search result. Any other asks a person in an agent run, and is refused in chat and over MCP. When the app fetches a page itself, it refuses IP addresses, localhost and private names, and checks each redirect again.',
			'<strong>A check every hour</strong>: a key nobody is using is tried hourly, without spending a search, so a dead one shows up in Settings.',
			'<strong>A skill</strong>: <code>web-knowledge-setup</code> has your coding agent walk you through it.',
		],
		concept: 'integrations',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/web-knowledge`,
		readme: 'plugins/web-knowledge/README.md',
		skills: ['web-knowledge-setup'],
	},

	{
		id: 'google',
		group: 'connect',
		icon: 'calendar',
		label: 'Google',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/google',
		...released('google'),
		shipsAs: 'optional',
		summary:
			'Lets the assistant work with your own Google account: calendar, tasks, contacts, Drive, Docs, Sheets, Slides and Gmail. Each person signs in once, with a personal or a work account, and an admin decides which of these products people can use.',
		adds: [
			'<strong>Eight products, one sign-in</strong>: Calendar, Tasks, Contacts, Drive, Docs, Sheets, Slides and Gmail. Calendar starts on. An admin switches on the others, and each person is asked only for what’s on.',
			'<strong>Your account, only for you</strong>: the assistant uses the account of the person asking. Nobody else in the organisation can see it or use it, admins included.',
			'<strong>Google’s own questions, in the chat</strong>: before most changes, such as inviting people to a meeting, Google asks you to confirm and the question appears in the conversation. It doesn’t ask about everything: a new task or a draft is covered by your app’s own approval instead.',
			'<strong>Work accounts only, if you like</strong>: an admin can name your company’s domains, and any other Google account is refused.',
			'<strong>A setting for every tool</strong>: Always allow, Needs approval or Off. Tools that change something start on Needs approval, in chat and in agent runs. You can change that for your own account, but not turn on a tool an admin has turned off. The app warns you before you set one that reaches other people to Always allow.',
			'<strong>Google’s own MCP servers</strong>: the plugin declares them and Rocketflare does the rest, so it adds no tables, no pages and no scheduled jobs. An admin has to turn on AI tool connections in Settings first, which start off. Your code can call them too, with <code>ctx.integrations.mcp(\'google/calendar\')</code>.',
			'<strong>Two secrets and a skill</strong>: <code>GOOGLE_APPS_CLIENT_ID</code> and <code>GOOGLE_APPS_CLIENT_SECRET</code>, from your own Google Cloud project. The <code>google-setup</code> skill has your coding agent walk you through creating it. An organisation can bring its own Google app instead.',
			'<strong>Know about Google’s review</strong>: an app offered to the public needs Google’s approval to read Gmail or Drive, which can include a yearly security assessment. An app used only inside your own Google Workspace doesn’t.',
		],
		concept: 'integrations',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/google`,
		readme: 'plugins/google/README.md',
		skills: ['google-setup'],
		tables: false,
	},
	{
		id: 'm365',
		group: 'connect',
		icon: 'building',
		label: 'Microsoft 365',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/m365',
		...released('m365'),
		shipsAs: 'optional',
		summary:
			'Lets the assistant work with your own Microsoft calendar, mail and files. An admin can also bring your company’s people, groups and calendars into the app. Either works without the other.',
		adds: [
			'<strong>M365 MCP, your own account</strong>: each person signs in once with a work or personal Microsoft account. Nobody is ever lent the organisation’s connection.',
			'<strong>Three products</strong>: Calendar starts on. An admin switches on Mail and Files. The assistant can read events and find a free time, search and read mail, and search and read the files in your own OneDrive.',
			'<strong>A yes before anything changes</strong>: creating, changing, answering or cancelling an event, saving a draft, sending and replying all start on Needs approval. What you approve in chat names everybody who will hear about it.',
			'<strong>A setting for every tool</strong>: Always allow, Needs approval or Off, set by an admin. You can choose again for your own account, but not turn on a tool an admin has turned off.',
			'<strong>M365 Sync, if you want it</strong>: a separate connection, approved once by a Microsoft administrator. It copies in people, groups and memberships, and members’ calendars from 30 days back to 90 ahead. It runs every hour, and at once when Microsoft says people or groups have changed.',
			'<strong>My calendar</strong>: a page where each member sees their own synced events. Owners and admins can see everybody’s.',
			'<strong>One Entra app for both</strong>: your developer registers it with Microsoft and sets <code>M365_CLIENT_ID</code> and <code>M365_CLIENT_SECRET</code>. An organisation can bring its own app instead. The secret lasts 24 months at most, then has to be replaced.',
			'<strong>Commands and a skill</strong>: <code>rocketflare m365 status</code> and <code>sync</code>, and <code>m365-setup</code>, which registers the app with you.',
			'<strong>It replaces the connectors plugin</strong>: the directory sync used to need both. The upgrade steps say how to remove <code>connectors</code>, and nobody connects again.',
		],
		concept: 'integrations',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/m365`,
		readme: 'plugins/m365/README.md',
		skills: ['m365-setup'],
	},

	{
		id: 'github',
		group: 'connect',
		icon: 'branch',
		label: 'GitHub',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/github',
		...released('github'),
		shipsAs: 'optional',
		summary:
			'Lets the assistant and your agents work with GitHub: issues, pull requests, repositories and Actions. Each person connects their own account, and an admin decides which of these people can use.',
		adds: [
			'<strong>Four products</strong>: Issues starts on. An admin switches on Pull requests, Repositories and Actions. Each one adds to what’s sent with every chat message, so turn on only what people use.',
			'<strong>Two ways to connect</strong>: sign in with GitHub, through a GitHub App your developer registers, or paste a fine-grained token, which needs no app.',
			'<strong>Your account, not a shared one</strong>: an admin may also connect an account for the organisation. The assistant uses it for people without their own only if the admin shares it, and sharing starts off.',
			'<strong>A setting for every tool</strong>: tools that read start on Always allow, and tools that change something start on Needs approval. An admin can change any of them. You can choose again for your own account, but not turn on a tool an admin has turned off.',
			'<strong>GitHub’s own MCP server</strong>: the plugin declares it and Rocketflare does the rest, so it adds no tables, pages or scheduled jobs. An admin has to turn on AI tool connections in Settings first, which start off. A tool GitHub adds later isn’t used until a release of the plugin names it. Deleting a repository is left out.',
			'<strong>No paid Copilot licence needed</strong>: it was tested with an account on Copilot Free. GitHub documents the server as “available to all GitHub users regardless of plan type”.',
			'<strong>Know about text from strangers</strong>: anyone can write an issue on a public repository, and it can carry instructions aimed at the assistant. Leave changes on Needs approval, above all where an account can read private repositories.',
			'<strong>Two secrets and a skill</strong>: <code>GITHUB_CLIENT_ID</code> and <code>GITHUB_CLIENT_SECRET</code>, only if people will sign in. <code>github-setup</code> has your coding agent walk you through it.',
		],
		concept: 'integrations',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/github`,
		readme: 'plugins/github/README.md',
		skills: ['github-setup'],
		tables: false,
	},
	{
		id: 'issue-reports',
		group: 'insight',
		icon: 'message',
		label: 'Issue reports',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/issue-reports',
		...released('issue-reports'),
		shipsAs: 'optional',
		summary:
			'Ideas & issues: anyone on the team talks a bug or an idea through with an agent, which asks until it’s clear and logs it on GitHub once they approve the draft.',
		adds: [
			'<strong>An Ideas & issues page</strong>: under Feedback in the sidebar. Describe a problem or an idea in your own words, answer the agent’s questions one at a time, review the draft, and see the conversations you’ve shared.',
			'<strong>An agent that asks before it logs anything</strong>: it searches the repository for an existing issue, and posts nothing until the person says yes to a draft that names the repository. A confirmed duplicate becomes a comment on the existing issue.',
			'<strong>One repository, or one each</strong>: your developer names a repository for the whole app. With the <a href="/plugins/github/">GitHub plugin</a>, an organisation that has connected its own account can choose its own instead, in Settings → Integrations → Ideas & issues. That plugin is optional.',
			'<strong>Logged as the organisation</strong>: reports to a chosen repository go in as the organisation’s account, whoever wrote them. If that connection breaks, reports can’t be logged and the page says why. They never go to the other repository instead.',
			'<strong>Safe to try again</strong>: if GitHub refuses or doesn’t answer, the draft is kept with the reason. A report whose answer was lost is looked for before anything is posted, so it isn’t logged twice.',
			'<strong>What goes to GitHub</strong>: the draft, the person’s name, the page they were on and the whole conversation. The review step says so. Screenshots and attachments aren’t supported.',
			'<strong>A prompt you can override</strong>: <code>issue-reports</code>, per organisation in Settings → Prompts, with its model chosen in Settings → Agent models.',
			'<strong>One table and a skill</strong>: <code>issue_reports_settings</code> holds each organisation’s choice of repository. <code>issue-reports-setup</code> walks through the setup.',
		],
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/issue-reports`,
		readme: 'plugins/issue-reports/README.md',
		skills: ['issue-reports-setup'],
		contributedBy: { name: 'Mosaic Data', url: 'https://mosaicdata.ai/' },
	},

	{
		id: 'freeagent',
		group: 'connect',
		icon: 'receipt',
		label: 'FreeAgent',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/freeagent',
		...released('freeagent'),
		shipsAs: 'optional',
		summary:
			'Brings your FreeAgent accounts (UK accounting) into your app: bank transactions, bills, invoices and contacts, kept up to date every hour. An admin connects it once.',
		adds: [
			'<strong>One company per organisation</strong>: an admin signs in to FreeAgent in Settings → Integrations. Disconnecting keeps the copy of the books. Removing the connection deletes it.',
			'<strong>A sync every hour</strong>: also after connecting and on Sync now. It covers bank accounts, transactions, explanations, categories, contacts, bills and invoices. The first one reaches back about 400 days.',
			'<strong>A FreeAgent page</strong>: the last sync and anything that went wrong with it, unexplained transactions, and invoices with an overdue filter. Every member can see it, and owners and admins can sync.',
			'<strong>Seven tools for the assistant and agents</strong>: five look things up in the copied books, for anyone who can see the page. Two write to FreeAgent, to explain a transaction or create a bill. Only owners and admins are offered those, and they start on Needs approval.',
			'<strong>A setting for every tool</strong>: an admin sets each one to Always allow, Needs approval or Off.',
			'<strong>Sandbox and production kept apart</strong>: <code>FREEAGENT_ENVIRONMENT</code> picks where a new connection is made, and a connection stays where it was made.',
			'<strong>A service API and an extension</strong>: other plugins explain transactions, attach receipts and create bills through exported functions, and hear about every sync through <code>freeagent:sync-listeners</code>.',
			'<strong>Analytics cubes</strong>: when the analytics plugin is installed: spend and income by month and category, unexplained count and amount, outstanding and overdue.',
			'<strong>Commands and a skill</strong>: <code>rocketflare freeagent status</code> and <code>sync</code>, and <code>/freeagent</code>, which walks through registering the app, secrets, connecting and troubleshooting.',
		],
		concept: 'integrations',
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/freeagent`,
		readme: 'plugins/freeagent/README.md',
		skills: ['freeagent'],
	},

	{
		id: 'inbox',
		group: 'connect',
		icon: 'inbox',
		label: 'Inbox',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/inbox',
		...released('inbox'),
		shipsAs: 'optional',
		summary:
			'Inbound email for your app: forward receipts, invoices and notices to an address on your domain, and they arrive parsed, with their attachments, ready for other plugins to act on.',
		adds: [
			'<strong>An address per organisation</strong>: mail reaches the Worker through Cloudflare Email Routing. Each organisation picks a local part, and <code>receipts+anything@</code> reaches it too.',
			'<strong>Checked before it is accepted</strong>: against the organisation’s sender allow-list and the SPF, DKIM and DMARC verdicts Cloudflare recorded. Anything refused is bounced with a reason the forwarding mailbox shows.',
			'<strong>An Inbox page</strong>: messages, sender and forwarder, authentication verdicts, text body and attachments, with reprocess and delete. Settings → Inbox, under Workspace, holds the address, the allow-list and the on/off switch.',
			'<strong>Forwards split apart</strong>: each email forwarded as an attachment becomes a message of its own, linked to the forward it came in. Gmail and Proton forwarding confirmations are let through, with their code and link shown.',
			'<strong>Searchable from chat</strong>: each message and its PDF, Office, HTML and text attachments are indexed into the knowledge base, which it needs the kit’s knowledge surface for. Switchable in Settings.',
			'<strong>Agent tools and an extension</strong>: <code>inbox_list_messages</code> and <code>inbox_get_message</code>, both read-only, and <code>inbox:consumers</code> so a plugin is called once per parsed message.',
			'<strong>Three tables and R2</strong>: settings, messages and attachments, each organisation’s kept separate. The bytes live in R2 per organisation and are purged with it.',
			'<strong>Commands and a skill</strong>: <code>rocketflare inbox list</code> and <code>status</code>, and <code>/inbox</code>, which covers Email Routing setup, forwarding, testing and troubleshooting.',
		],
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/inbox`,
		readme: 'plugins/inbox/README.md',
		skills: ['inbox'],
	},
	{
		id: 'guide',
		group: 'knowledge',
		icon: 'document',
		label: 'User guide',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/guide',
		...released('guide'),
		shipsAs: 'optional',
		summary:
			'A user guide to your app, inside your app. People search it and ask it questions from any screen. Your coding agent writes it from the code and is told when a change may have made a page out of date.',
		adds: [
			'<strong>A guide reader</strong>: <code>/guide</code>: contents with search, the page and Ask the Guide side by side, with a User guide nav item and Home link. Admin pages are invisible to members: not in the contents, a 404 by URL and never in search.',
			'<strong>Ask the Guide</strong>: a <strong>?</strong> button in the header, or the <kbd>?</kbd> key, opens it over any screen. It answers from the guide only, knows which screen you asked from, and cites the sections it used.',
			'<strong>Search by meaning</strong>: each section is stored once as platform knowledge, the same for every organisation and always embedded, so search is semantic as well as keyword. Chat and agents can search the guide too.',
			'<strong>Pages you own</strong>: markdown in <code>docs/guide/</code>, seeded with four starter pages and never touched by an upgrade. Each page names the code it describes and the commit it was last checked at.',
			'<strong>A skill</strong>: <code>/guide</code> with <code>init</code>, <code>write</code>, <code>sync</code> and <code>audit</code>: your coding agent writes the pages from your screens and routes, a separate sub-agent fact-checks them, and sync rewrites only what changed.',
			'<strong>A stale-docs hook</strong>: a Claude Code Stop hook that prints one line when a session changed code a guide page describes, so the guide is swept before the commit rather than after a customer notices.',
		],
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/guide`,
		readme: 'plugins/guide/README.md',
		skills: ['guide'],
		tables: false,
	},
	{
		id: 'global-search',
		group: 'knowledge',
		icon: 'search',
		label: 'Global search',
		repo: PLUGINS_REPO,
		repoLabel: 'rocketflare-dev/rocketflare-plugins',
		subdir: 'plugins/global-search',
		...released('global-search'),
		shipsAs: 'optional',
		summary:
			'Deprecated: search is built into the kit from 1.25.0, so a new app doesn’t need this. One search box, opened with ⌘K, to go anywhere, run a command or find anything a person may see in your app (people, agents, chats and documents). Any installed plugin can add its own results and commands.',
		adds: [
			'<strong>A ⌘K palette</strong>: from any page, or the search box in the header: keyboard navigation, recent items, and a Search everything link to <code>/search/all</code>, the full ranked list with filters by kind.',
			'<strong>Instant Go to and Commands</strong>: every page and settings tab you may open, and commands such as New chat and Invite people, matched in the browser as you type, with no request.',
			'<strong>Four providers</strong>: people for owners and admins, agents, your own chats, and documents through the kit’s keyword-and-meaning search, each behind the permission of the page it opens.',
			'<strong>Fused ranking</strong>: Reciprocal Rank Fusion over every provider’s list, with optional re-ranking of the top 50 by a Cohere, Voyage AI, Fireworks AI or compatible endpoint on the organisation’s own key, set in Settings → Re-ranking.',
			'<strong>An extension point</strong>: another plugin adds results by declaring a provider and commands by declaring them on its UI entry, without importing this one, so an app without it still compiles.',
			'<strong>One table</strong>: <code>global_search_settings</code>, one row per organisation, each organisation’s kept separate. The re-ranker key is sealed at rest and never sent back.',
		],
		changelogUrl: `${PLUGINS_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${PLUGINS_REPO}/tree/main/plugins/global-search`,
		readme: 'plugins/global-search/README.md',
	},
	{
		id: 'sso',
		group: 'connect',
		icon: 'key',
		label: 'Single sign-on (SAML + SCIM)',
		availability: 'partners',
		kit: '>=1.2.0 <2',
		version: '1.1.1',
		shipsAs: 'optional',
		summary:
			'Lets each organisation’s people sign in with their own company login, such as Okta or Microsoft Entra ID. The company’s directory can add, change and remove people by itself. It uses SAML and SCIM, the standards larger companies ask for.',
		adds: [
			'<strong>A SAML 2.0 service provider</strong>: native, with no broker in between. Sign-in starts from your app; an organisation imports its identity provider’s metadata as XML or from a URL. IdP-initiated sign-in is there too, off by default.',
			'<strong>Hardened verification</strong>: the identity provider’s certificate is pinned when the connection is saved, and the one inside a response is never trusted. Signature wrapping is refused, every sign-in request is single-use, a replayed assertion is caught, and the audience, recipient and time window are all checked.',
			'<strong>Verified email domains</strong>: an organisation proves it owns a domain with a DNS TXT record (<code>_rocketflare-sso.example.com</code> for <code>example.com</code>), checked over DNS-over-HTTPS. One domain belongs to one organisation.',
			'<strong>SSO required</strong>: set per verified domain. Those addresses can then no longer sign in by magic link, Google, Microsoft, OIDC or dev login. Bootstrap admins stay exempt, so there is always a way back in, and an organisation that turns SSO off signs in with the kit’s own methods again.',
			'<strong>SCIM 2.0 provisioning</strong>: in both the Okta and the Entra dialect: users created and updated, groups pushed and mapped to roles. Deactivating someone removes their membership and ends their sessions at once.',
			'<strong>Sign in with SSO</strong>: on the login page: type an email, and its domain finds the organisation’s identity provider.',
			'<strong>Eight tables</strong>: all prefixed <code>sso_</code>, with the migration generated by the host. It works in both tenancy modes, multi and single.',
			'<strong>Tried against real providers</strong>: verified live against Okta, for SAML and SCIM, and against Mock SAML. Its README has setup guides for Okta, Microsoft Entra ID and Google Workspace.',
		],
		dependencies: ['xml-crypto 6.4.0', '@xmldom/xmldom 0.9.12'],
	},
	{
		id: 'sites',
		group: 'build',
		icon: 'window',
		label: 'Sites',
		availability: 'partners',
		kit: '>=1.17.0 <2',
		version: '1.2.0',
		shipsAs: 'optional',
		summary:
			'Public websites run from your app: pages in several languages, edited visually inside the app and served from the same Worker on hosts of their own, from blocks and a theme your developers own in code.',
		adds: [
			'<strong>Sites on their own hosts</strong>: <code>www.example.com</code> and <code>docs.example.com</code> beside the app, from the same Worker. Pages are rendered on the server, cached at the edge and kept in R2: a visit that misses the edge cache still makes no database query, the last good page is served if the database is down, and a publish is live within about a minute.',
			'<strong>A strict CSP on every page</strong>: by default a page loads no script. Site CSS is a build of its own, and the public CSP refuses the admin bundle.',
			'<strong>A visual editor</strong>: Puck, inside the app: type on the canvas, switch between desktop, tablet and phone, change language from the toolbar, and publish now, on a schedule or through a review.',
			'<strong>Pages in several languages</strong>: each with its own translated slug, SEO fields and <code>hreflang</code>. AI translation writes a draft in the background and asks before it replaces anyone’s edits.',
			'<strong>Blocks and themes in code</strong>: <code>defineBlock</code> and <code>defineSite</code> in a directory the app owns, which a plugin upgrade never touches. Reusable elements, header and footer regions, menus, templates and redirects on top.',
			'<strong>Media and site settings</strong>: images through Cloudflare Images, from a library per site and one shared across sites, and a favicon and social-sharing image for the whole site chosen from them.',
			'<strong>A forms library</strong>: forms built once and placed on any page, with conditions, steps, file uploads and text in every language. They sit behind Turnstile, work without JavaScript, and each submission can start an agent.',
			'<strong>Collections</strong>: lists your editors keep up to date, such as offices or a price list, with the fields defined in code. Entries are translated and published like pages, and can fill a form’s options.',
			'<strong>Audiences</strong>: a page, one block of a page or a collection entry can be shown to some visitors, or hidden from them. Staff tick who is in each audience. It needs an app that can tell its visitors apart, which the portal plugin does.',
			'<strong>Your app’s own data on a page</strong>: a developer writes a block that reads it, such as a customer’s open orders, and editors place it.',
			'<strong>Sites in chat and over MCP</strong>: the assistant finds, reads, edits and publishes with the rights of the person asking. In chat, anything visitors would see waits for that person’s approval.',
			'<strong>Knowledge and types to build on</strong>: published pages go into the knowledge base, so chat can answer from the site, and every contract, schema and event payload is exported for the app’s own code.',
			'<strong>Text for AI tools</strong>: every site serves <code>/llms.txt</code>, <code>/llms-full.txt</code> and a Markdown twin of each published page at <code>&lt;path&gt;.md</code>, built from the page’s own blocks with no AI involved. On by default, with a switch per site.',
			'<strong>An AI page builder</strong>: Build with AI writes a new draft from a description, from the site’s own blocks, library images and knowledge. It never publishes.',
			'<strong>A CLI and eight agent skills</strong>: <code>rocketflare sites</code> for export, import (and publish), audit and authoring; skills for Claude Code that set a site up, copy a design, migrate an existing site live, write pages, and build forms and collections.',
		],
		skills: [
			'sites-setup',
			'sites-copy-design',
			'sites-migrate',
			'sites-new-page',
			'sites-forms',
			'sites-migrate-forms',
			'sites-collections',
			'sites-form-component',
		],
		dependencies: [
			'@dnd-kit/react 0.4.0',
			'@puckeditor/core 0.24.3',
			'@tiptap/core 3.33.0',
			'@tiptap/pm 3.33.0',
			'@tiptap/react 3.33.0',
			'@tiptap/starter-kit 3.33.0',
		],
	},
	{
		id: 'portal',
		group: 'connect',
		icon: 'users',
		label: 'Portal',
		availability: 'partners',
		kit: '>=1.17.0 <2',
		version: '1.0.0',
		shipsAs: 'optional',
		summary:
			'Partners, customers or a community sign in on your public website, and each person sees the pages meant for them. Use the parts you need: tiers, team pages and a public directory are all optional.',
		adds: [
			'<strong>Sign-in on your own website</strong>: a link sent by email, on the site’s own address, with no password to set or forget.',
			'<strong>Organisations and their people</strong>: partner firms, customer companies, or members on their own. Staff invite the first person, and an organisation’s own admin invites the rest.',
			'<strong>Who sees what</strong>: by kind of organisation, tier, whether somebody manages it, and any field your app adds. Staff choose it page by page or block by block, in the sites plugin.',
			'<strong>Seven blocks for your pages</strong>, each optional: sign in, register, account, a message, team, directory entry and the public directory.',
			'<strong>Staff pages</strong>: the organisations, each with its people, invitations and directory entry, and settings. An app with a section for partners or customers can show the same panels there.',
			'<strong>A look at the site as they see it</strong>: staff open the website as somebody from one organisation would find it. Nothing can be changed there.',
			'<strong>Organisations your app already has</strong>: portal asks your own records for a firm’s name, tier and status each time, and keeps no copy.',
			'<strong>Four agent tools</strong>: find and read organisations, list their people, and hide a directory entry. None lets anybody in or puts anybody out.',
		],
		requires: ['sites'],
		skills: ['portal-setup'],
	},
	{
		id: 'mobile',
		group: 'build',
		icon: 'phone',
		label: 'Mobile app',
		availability: 'partners',
		kit: '>=1.18.0 <2',
		version: '0.2.0',
		shipsAs: 'optional',
		tables: false,
		summary:
			'An Android and iPhone app for the Rocketflare app you already have. It shows your own pages, and you can make any of them native. An inbox, approvals and chat built for the phone get you started.',
		adds: [
			'<strong>A phone app in your own code</strong>: <code>apps/mobile/</code>, built with Expo and React Native, with your name, icon, colours, tabs and screens. You build it on your computer and submit it under your own store account.',
			'<strong>Your web app’s pages</strong>: loaded from your server, so a change to a page needs no new version of the phone app.',
			'<strong>Three native screens to start from</strong>: the inbox, an agent’s request to approve or reject, and chat. Any other page can become native too: write its screen and name the page it replaces.',
			'<strong>Sign-in through the phone’s browser</strong>: with whichever ways of signing in your app offers, once for native screens and web pages.',
			'<strong>App links</strong>: a link such as <code>acme://documents</code> opens that page in the app.',
			'<strong>Reading offline</strong>: the inbox and the chats opened before, encrypted on the phone and deleted on sign-out. Nothing is sent without a connection.',
			'<strong>A lock</strong>: a fingerprint, face or PIN, for each person who turns it on.',
			'<strong>Version checks</strong>: the server says which versions of the phone app it still works with, and the app asks people to update.',
			'<strong>Two commands</strong>: <code>mobile doctor</code> checks the project and the computer before a build, and <code>mobile preview</code> opens the project in the Rocketflare Preview app from a development server.',
		],
	},
	{
		id: 'desktop',
		group: 'build',
		icon: 'window',
		label: 'Desktop app',
		availability: 'partners',
		kit: '>=1.19.0 <2',
		version: '0.1.0',
		shipsAs: 'optional',
		tables: false,
		summary:
			'A Mac, Windows and Linux app for the Rocketflare app you already have. Your web app runs in a window of its own, under your own name and icon, and stays in the tray when you close it.',
		adds: [
			'<strong>A desktop app in your own code</strong>: <code>apps/desktop/</code>, built with Tauri 2, with your name, icon and colours. You build it on your own computers and sign it with your own certificates.',
			'<strong>Your whole web app</strong>: loaded from your server, so a change to a page needs no new version of the desktop app.',
			'<strong>Sign-in through the browser</strong>: with whichever ways of signing in your app offers. The window then keeps the session.',
			'<strong>Notifications</strong>: your app’s own, shown by the computer while the window isn’t in front. A click opens the page.',
			'<strong>A tray icon</strong>: closing the window keeps the app running.',
			'<strong>App links</strong>: a link such as <code>acme://documents</code> opens that page in the app.',
			'<strong>Updates</strong>: the app looks for a new version once a day and installs it when the person agrees. It refuses one you didn’t sign.',
			'<strong>Version checks</strong>: the server says which versions of the desktop app it still works with, and an older one shows only a message asking for the update.',
			'<strong>A check before you build</strong>: <code>desktop doctor</code> looks at the computer, the settings and the signing, and says how to fix what’s wrong.',
		],
		skills: ['desktop-release'],
	},
	{
		id: 'example-feature',
		group: 'build',
		icon: 'puzzle',
		label: 'Example feature',
		repo: KIT_REPO,
		repoLabel: 'rocketflare-dev/rocketflare',
		kit: '>=1.0.0 <2',
		/** It ships with the kit and takes the kit's version (its plugin.json in the kit's release). */
		version: '1.0.0',
		shipsAs: 'vendored',
		summary:
			'A small example for developers: a notes list that uses every part a plugin can have. It comes with the kit. Read it, then delete it.',
		adds: [
			'<strong>A table</strong>: <code>example_notes</code>, scoped to one organisation, and its migration generated by the host.',
			'<strong>A gated route</strong>: <code>/api/example-feature</code> behind a feature flag, on the mount rather than route by route, answering 404 rather than 403 when the flag is off.',
			'<strong>A job, an agent tool and two hooks</strong>: the shortest job handler in the repository, a tool on every agent run, a welcome note for a new organisation and two more for the demo seed.',
			'<strong>A page and two commands</strong>: a nav item and a lazy route sharing one guard with the mount, plus <code>rocketflare example-feature ping</code> and <code>… notes list</code>.',
			'<strong>Its own tests</strong>: API, UI and config, discovered by the host, including the one that proves one organisation cannot read another’s notes.',
			'<strong>A skill</strong>: <code>example-feature</code>, which walks your coding agent through the flag, the notes, the queued ping job and the signed public link, so you can see each slot work before you delete it.',
		],
		changelogUrl: `${KIT_REPO}/blob/main/CHANGELOG.md`,
		docsUrl: `${KIT_REPO}/blob/main/packages/plugin-example-feature/README.md`,
		skills: ['example-feature'],
	},
]

export const pluginById = (id: string) => {
	const p = PLUGINS.find((x) => x.id === id)
	if (!p) throw new Error(`Unknown plugin id: ${id}`)
	return p
}

/** A commercial plugin: partners only, from a private repository the site never names. */
export const isPartnerOnly = (p: Plugin): p is PartnerPlugin => p.availability === 'partners'

/**
 * A plugin that must be public — for a page that links its repository or prints its install
 * command. Throws for a commercial one, so such a page fails the build instead of linking nowhere.
 */
export const publicPluginById = (id: string): PublicPlugin => {
	const p = pluginById(id)
	if (isPartnerOnly(p)) throw new Error(`Plugin '${id}' is partners-only and has no public repository`)
	return p
}

/**
 * The command that installs a plugin — the repository at its release tag. A vendored
 * plugin has none: it ships in the kit. Nor does a commercial one: its
 * repository is private, and its page sends the reader to /partners/ instead.
 */
export const installCommand = (p: Plugin) =>
	isPartnerOnly(p) || p.shipsAs === 'vendored'
		? null
		: `pnpm plugin add ${p.repo}.git@${p.tag ?? p.version}${p.subdir ? ` --subdir ${p.subdir}` : ''}`

/** The plugin's page on this site. */
export const pluginPath = (p: Plugin | string) => `/plugins/${typeof p === 'string' ? p : p.id}/`

/** How many first-party plugins there are — use this, never a literal, in copy. */
export const PLUGIN_COUNT = PLUGINS.length

/** The catalogue's two groups: MIT and installable by anyone, or commercial and for partners. */
export const OPEN_SOURCE_PLUGINS = PLUGINS.filter((p): p is PublicPlugin => !isPartnerOnly(p))
export const COMMERCIAL_PLUGINS = PLUGINS.filter(isPartnerOnly)
