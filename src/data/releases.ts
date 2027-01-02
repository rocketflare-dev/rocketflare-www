/**
 * The kit's 1.x releases, mirroring the frontmatter of `docs/upgrades/*.md` in the kit repository.
 *
 * Committed data on purpose, like every other kit literal on this site: the site is a separate
 * repository and must build without the kit checked out beside it. `npm run sync:releases`
 * regenerates the list from a sibling `../rocketflare` checkout (or `--kit <dir>`); run it when a
 * release is cut. The 0.x releases are frozen in `releases-0x.ts`, which the sync never touches.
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
		version: '1.0.0',
		date: '2026-12-07',
		summary:
			'The kit’s code moves into packages every app starts with, so a later release merges into an app that has changed it: kit code you never touched is replaced, code you edited is merged, and a clash keeps your version. A plugin has one shape, a package. A 0.x app reaches 1.0 by replanting, not by upgrading.',
		breaking: true,
		migrations: true,
		areas: ['scripts', 'docs', 'api', 'ui', 'tests', 'config', 'seed', 'examples', 'shared', 'ci', 'cli', 'agents', 'ai', 'mcp', 'plugins', 'tooling', 'database', 'db', 'tools', 'permissions', 'testkit', 'rename', 'web'],
	},
	{
		version: '1.0.1',
		date: '2026-12-07',
		summary:
			'A personal gitignore that hides the .claude folder no longer hides the kit’s rules and skills from git, or fails the test suite on your machine.',
		breaking: false,
		migrations: false,
		areas: ['config'],
	},
	{
		version: '1.1.0',
		date: '2026-12-08',
		summary:
			'The side nav takes children: an item can open nested items in place, or drill into a panel of its own, and a list of data records can drill into a panel per record. A reload or a deep link lands on the drilled level, and it all works in the mobile drawer. Also: the admin console opens the one organisation in single-tenant mode, the docs say pnpm run deploy rather than a bare pnpm deploy, and the replant tooling closes the gaps a real replant found.',
		breaking: false,
		migrations: false,
		areas: ['ui', 'docs', 'cli', 'api'],
	},
	{
		version: '1.2.0',
		date: '2026-12-11',
		summary:
			'Worker startup stays cheap as an app grows: the kit loads its AI and MCP SDKs, its routes and its job, agent and hook bodies on first use, so a full app with every plugin starts on less than half the code it did. Every build reports what loads at startup, pnpm startup measures it locally or on a throwaway Worker, and each deploy warns before Cloudflare’s startup limit gets close. Also: a phone shell with a drawer, background work relayed to run near the database, data residency for R2, KV and the hub, and an email outbox.',
		breaking: false,
		migrations: true,
		areas: ['api', 'docs', 'config', 'provisioning', 'tools', 'tests', 'ui', 'plugins', 'tooling', 'cli'],
	},
	{
		version: '1.2.1',
		date: '2026-12-11',
		summary:
			'Fixes from the first replants and upgrades of real apps: an upgrade remembers a conflicting file you resolved by hand, so its next merge starts from the right release, and a merge that would declare a name twice is held for you rather than written. The replant keeps your own licence, names the release it plants and refuses an out-of-date main.',
		breaking: false,
		migrations: false,
		areas: ['tooling', 'docs'],
	},
	{
		version: '1.3.0',
		date: '2026-12-12',
		summary:
			'Background work now runs near your database on Cloudflare, as 1.2.0 meant it to: queue jobs and cron ticks reach the Worker and are admitted, where 1.2.0 and 1.2.1 failed every one once the relay was switched on. Your domains reach more of the kit through its public entries: files and agent runs to link to, documents to store, UI to lend each other, agents behind a feature flag, and AI errors to tell apart. Also: a single-tenant app’s gate passes route conformance, and a busy cron or a large UI bundle warns rather than fails.',
		breaking: false,
		migrations: false,
		areas: ['api', 'docs', 'tests', 'tooling', 'config', 'ui', 'testkit'],
	},
	{
		version: '1.4.0',
		date: '2026-12-12',
		summary:
			'In an app, the kit’s limits now warn and its defaults are yours to change: a design-lint ban or a test that pinned a kit default no longer fails an app that adjusts it. Domains and plugins also reach more of the kit through its public entries.',
		breaking: false,
		migrations: false,
		areas: ['api', 'shared', 'docs', 'cli', 'config', 'ui', 'testing', 'tooling', 'knowledge', 'plugins', 'database', 'provisioning'],
	},
	{
		version: '1.5.0',
		date: '2026-12-13',
		summary:
			'A privacy fix for every app: a logged error no longer carries a failed query’s values, so names and emails stay out of your logs. A role can now be confined to a few paths for an outside party and is refused everywhere else, including the API, MCP and background runs.',
		breaking: false,
		migrations: false,
		areas: ['api', 'docs', 'config', 'shared', 'ui', 'tooling'],
	},
	{
		version: '1.6.0',
		date: '2026-12-14',
		summary:
			'Upgrades now merge like git: no lock file or held files, the scaffold you edited is merged rather than frozen, and the report lists only the porting steps that apply to your app, two for an untouched one. The kit tests itself, so your gate runs your own tests plus the kit’s harm checks, and new seams replace most reasons to edit the kit’s code.',
		breaking: true,
		migrations: false,
		areas: ['tooling', 'docs', 'cli', 'api', 'config', 'tests', 'ui'],
	},
	{
		version: '1.6.1',
		date: '2026-12-14',
		summary:
			'Your app’s tests start in about a second per step instead of seventeen, cutting a real app’s run from 83 to 37 seconds. The sign-in page no longer says a link was sent to an address outside your allowed email domains.',
		breaking: false,
		migrations: false,
		areas: ['ui', 'docs', 'config', 'tooling', 'tests'],
	},
	{
		version: '1.7.0',
		date: '2026-12-15',
		summary:
			'An app that runs without a staging environment can now say so, and the deploy check stops asking for staging ids. A tracing vendor of your own can watch every database query through one option, and size warnings on the UI bundle never fail a build. The docs now describe upgrades as they work today and invite you to send a kit bug back as an issue or pull request.',
		breaking: false,
		migrations: false,
		areas: ['docs', 'config', 'api', 'tooling', 'ui'],
	},
	{
		version: '1.8.0',
		date: '2026-12-16',
		summary:
			'A tab left open across a release no longer breaks: it offers a refresh with a clear update bar, and a page the release replaced reloads itself instead of showing an error. Plugins and domains can now refuse or prepare for an organisation being deleted, a deployment can limit creating organisations to platform admins, and the test suite holds up on a busy machine.',
		breaking: false,
		migrations: false,
		areas: ['ui', 'api', 'build', 'docs', 'config'],
	},
	{
		version: '1.9.0',
		date: '2026-12-17',
		summary:
			'Upgrades get quieter: a change the upgrade already merged into your own file no longer shows up as a step to do, and an app with its own layout can show the update bar too. Plus a batch of small fixes from an issue review: clearer wording, a correct exit code from the command line, and a rename that leaves your design notes alone.',
		breaking: false,
		migrations: false,
		areas: ['cli', 'ui', 'config', 'docs', 'build'],
	},
	{
		version: '1.10.0',
		date: '2026-12-19',
		summary:
			'A faster app: each request, job and agent step asks the database fewer questions, a chat reply reaches the model in four round trips instead of ten, and a page starts loading its code while you are still signing in. The sales example is now a real pipeline, with a board you drag leads across, a funnel, and a page for each lead where you edit it and watch the qualify agent work.',
		breaking: false,
		migrations: true,
		areas: ['ui', 'api', 'docs'],
	},
	{
		version: '1.11.0',
		date: '2026-12-19',
		summary:
			'The model pickers are current: new OpenAI, Claude and Fireworks models, offered and priced, and Settings → AI marks a model its vendor no longer offers or is retiring.',
		breaking: false,
		migrations: false,
		areas: ['ai'],
	},
	{
		version: '1.12.0',
		date: '2026-12-19',
		summary:
			'Reasoning is one setting for every model, from Off to Maximum, set for the whole organisation, per agent or per call, and Settings becomes a grouped menu that is quicker to find your way around.',
		breaking: false,
		migrations: false,
		areas: ['ai', 'ui', 'agents'],
	},
	{
		version: '1.13.0',
		date: '2026-12-21',
		summary:
			'Building an app with an agent now follows one map, from the first request to a finished stage: it keeps your rules in your words, hands each piece to a helper agent, and only calls the work done when every rule has a test and every check passes. Agents also say what they saved before they stopped, and the app uses your word for an organisation everywhere, emails and errors included.',
		breaking: false,
		migrations: true,
		areas: ['docs', 'tooling', 'api', 'ai', 'tools', 'rules', 'plugins', 'agents', 'ui', 'database', 'config'],
	},
	{
		version: '1.14.0',
		date: '2026-12-22',
		summary:
			'The examples now live in their own package, so a new app starts clean and adds back only the ones it wants. Your domains can give MCP clients their own slash commands, run their own model loops on your chat model under the same budget, and send mail with a reply-to and unsubscribe headers, and someone who signed up before your workspace was open now gets in on their next sign-in.',
		breaking: false,
		migrations: true,
		areas: ['api', 'docs', 'ui', 'shared', 'cli', 'db'],
	},
	{
		version: '1.15.0',
		date: '2026-12-23',
		summary:
			'Your agents can now work in the other systems your customers use: connect a service with an API key or a sign-in, for the whole organisation or for each person, add remote MCP servers with a choice per tool, and send and receive webhooks. Chat now asks before a tool that changes something runs, and carries on once you approve.',
		breaking: false,
		migrations: true,
		areas: ['api', 'database', 'config', 'ui', 'security', 'plugins', 'roles', 'docs'],
	},
	{
		version: '1.15.1',
		date: '2026-12-24',
		summary:
			'The fixes from the latest security audit: agents, chat approvals and connected services now act only for the people allowed to use them, and the app shell carries the same security headers as everything else.',
		breaking: false,
		migrations: false,
		areas: ['ai', 'agents', 'ui', 'security', 'api', 'roles', 'docs', 'config'],
	},
	{
		version: '1.15.2',
		date: '2026-12-24',
		summary:
			'A fix to one of the kit’s own checks, so plugins whose integrations send their own events, such as Microsoft 365, install cleanly.',
		breaking: false,
		migrations: false,
		areas: ['plugins', 'config'],
	},
	{
		version: '1.16.0',
		date: '2026-12-24',
		summary:
			'In an app with many customers, the database itself now keeps each organisation’s data apart, underneath the checks the app already makes. New apps get this by default, and existing ones have steps to turn it on. Apps that reach Postgres through Cloudflare Hyperdrive also get a fix for requests that could hang, so we recommend moving to version 4 of the postgres.js client if you had stayed on 3.4.',
		breaking: false,
		migrations: true,
		areas: ['db', 'api', 'jobs', 'agents', 'mcp', 'config', 'docs'],
	},
	{
		version: '1.16.1',
		date: '2026-12-24',
		summary:
			'Upgrading an existing multi-tenant app no longer turns row-level security on by accident: your own setting stays as you left it.',
		breaking: false,
		migrations: false,
		areas: ['upgrade', 'tests', 'docs'],
	},
	{
		version: '1.17.0',
		date: '2026-12-25',
		summary:
			'Partners, customers and members can sign in on an app’s public site with an emailed link, kept apart from your staff. Any page can have a chat about what it shows, with only the tools you picked. Before you deploy: a role your app no longer declares now opens nothing.',
		breaking: false,
		migrations: true,
		areas: ['permissions', 'plugins', 'members', 'docs', 'api', 'ui', 'shared', 'db', 'auth', 'config', 'tooling', 'email', 'tests', 'mcp', 'agents', 'upgrade'],
	},
	{
		version: '1.17.1',
		date: '2026-12-25',
		summary:
			'The kit’s filter for listing only your own staff now works when a service hands it the app’s contracts. In 1.17.0 it let everybody through in that one form, partners and customers included.',
		breaking: false,
		migrations: false,
		areas: ['permissions', 'tests'],
	},
	{
		version: '1.18.0',
		date: '2026-12-25',
		summary:
			'A plugin can now bring a phone app with it, and people sign in to that app through the phone’s browser. A new “Sign out everywhere” button on your account ends every session you have.',
		breaking: false,
		migrations: true,
		areas: ['ui', 'auth', 'plugins', 'db', 'api', 'shared', 'docs', 'tests', 'security', 'agents', 'integrations', 'tooling'],
	},
	{
		version: '1.18.1',
		date: '2026-12-26',
		summary:
			'Pages catch up on what they missed after a lost connection. A file somebody has lost access to no longer opens from their browser. Your log service gets the app’s log lines, and an assistant can make several MCP calls at once without them failing.',
		breaking: false,
		migrations: false,
		areas: ['api', 'security', 'docs', 'tests', 'agents', 'shared', 'ui', 'mcp', 'auth', 'observability', 'tooling'],
	},
	{
		version: '1.19.0',
		date: '2026-12-26',
		summary:
			'Lists of runs, documents and people stay fast as an organisation grows, and deleting a large one takes about a second. A knowledge search by an owner or an admin now finds the best passages in a big library, as everybody else’s did.',
		breaking: false,
		migrations: true,
		areas: ['api', 'database', 'tests', 'deploy', 'docs', 'security', 'agents', 'knowledge'],
	},
	{
		version: '1.20.0',
		date: '2026-12-26',
		summary:
			'Tests finish sooner on a machine with eight cores or more, a small change runs only the tests it can reach, and merging a pull request no longer repeats its checks on main.',
		breaking: false,
		migrations: false,
		areas: ['tests', 'config', 'tooling', 'docs'],
	},
	{
		version: '1.21.0',
		date: '2026-12-26',
		summary:
			'The assistant knows today’s date, and when a service such as Google wants to check something before it makes a change, its question appears in the chat. One sign-in can cover several of a company’s products, and an admin turns each one on or off and decides which actions need approval. A change you approved that then failed now says so, with the reason.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'docs'],
	},
	{
		version: '1.22.0',
		date: '2026-12-26',
		summary:
			'When an agent works in the background and a service such as Google wants to check something first, the run now waits and puts the question to someone who can approve that agent’s work. Before, it couldn’t ask, so the change failed.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'docs'],
	},
	{
		version: '1.23.0',
		date: '2026-12-27',
		summary:
			'You decide how the assistant uses the tools of an account you’ve connected: always allow, ask first, or never. Your admin’s choice is where each tool starts, and only a tool they’ve turned off stays off. Settings also says plainly whether each connection is on and what it still needs, and its menu is easier to find your way around.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'docs'],
	},
	{
		version: '1.24.0',
		date: '2026-12-27',
		summary:
			'Every integration is set up and controlled the same way: turn it on, choose its options, and set each tool to Always allow, Needs approval or Off. Agents use the organisation’s account for someone without their own only when an admin allows it.',
		breaking: false,
		migrations: true,
		areas: ['docs', 'tooling', 'api', 'ui', 'shared', 'db', 'cli'],
	},
	{
		version: '1.25.0',
		date: '2026-12-28',
		summary:
			'Press ⌘K anywhere to find people, records, facts, documents and your own chats in one box. When the app has read a fact wrong, or it has changed, you type the right one, it shows who set it, and Undo puts the old one back.',
		breaking: false,
		migrations: true,
		areas: ['api', 'shared', 'ui', 'db', 'docs'],
	},
	{
		version: '1.26.0',
		date: '2026-12-28',
		summary:
			'Upgrades are far smaller, and the upgrade report warns you about maps, embedded pages and marketing tags that the page security policy would block. People confined to one part of an app can upload files there again.',
		breaking: false,
		migrations: false,
		areas: ['auth', 'security', 'api', 'db', 'cli', 'ui', 'tests', 'docs', 'tooling', 'config'],
	},
	{
		version: '1.27.0',
		date: '2026-12-29',
		summary:
			'Connect as many services as you like: chat and agents now look up the tools they need instead of being sent every one with every question, so answers come sooner and cost less. Sign-in and public pages start faster too.',
		breaking: false,
		migrations: true,
		areas: ['api', 'ui', 'config', 'docs', 'shared', 'db'],
	},
	{
		version: '1.27.1',
		date: '2026-12-29',
		summary:
			'A database change now adds a few lines to a pull request, not thousands: your app keeps one snapshot of its schema, and deletes the old copies with its next migration.',
		breaking: false,
		migrations: false,
		areas: ['db', 'tooling'],
	},
	{
		version: '1.27.2',
		date: '2026-12-29',
		summary:
			'An upgrade now tells you how much of its diff you need to read, and gives you the command to commit old database snapshots separately, so they do not bury the real changes.',
		breaking: false,
		migrations: false,
		areas: ['db', 'tooling'],
	},
	{
		version: '1.28.0',
		date: '2026-12-31',
		summary:
			'Typechecking your app is much faster on a small CI machine and takes less memory, because the gate skips the kit packages you have not changed. You can also deploy on any Postgres 17 that Hyperdrive can reach, not only Neon.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs', 'ci', 'tooling'],
	},
	{
		version: '1.28.1',
		date: '2027-01-01',
		summary:
			'Set one address and replies to any email your app sends go to a mailbox somebody reads. The kit’s own code checks also do less work, so your CI finishes a little sooner.',
		breaking: false,
		migrations: false,
		areas: ['api', 'tooling', 'ci'],
	},
	{
		version: '1.29.0',
		date: '2027-01-01',
		summary:
			'A pull request that only changes documents or a version number no longer waits for the whole test suite. Running the tests needs one Postgres and nothing else, and it can be one you already have running.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs', 'tests'],
	},
	{
		version: '1.30.0',
		date: '2027-01-01',
		summary:
			'A change to a plugin’s content, such as the pages of your user guide, now gets through CI as quickly as a change to a document.',
		breaking: false,
		migrations: false,
		areas: ['config', 'docs', 'plugins'],
	},
	{
		version: '1.31.0',
		date: '2027-01-01',
		summary:
			'Your app’s checks now record how long each part took and which test failed, in a file any CI can collect. The AI evals also run without Docker on a machine that already has Postgres running.',
		breaking: false,
		migrations: false,
		areas: ['tests', 'ci', 'tooling'],
	},
	{
		version: '1.32.0',
		date: '2027-01-02',
		summary:
			'Each app now writes and keeps its own short README, and gives agents each part’s notes only when they work on it. You can add several plugins in one go, and a change to documents alone no longer needs the full checks before a push.',
		breaking: false,
		migrations: false,
		areas: ['docs', 'tooling', 'api', 'config', 'cli', 'testing'],
	},
]

/** Newest first — the order the changelog reads in. */
export const RELEASES_NEWEST_FIRST = [...RELEASES].reverse()

export const LATEST_RELEASE: Release | undefined = RELEASES_NEWEST_FIRST[0]
