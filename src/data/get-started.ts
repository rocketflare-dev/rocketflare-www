/**
 * Every literal the landing page and the Get Started page quote from the kit —
 * commands, the lines they print, flags, exit codes, skill names, demo
 * identities — in one place, so a change in the kit is one edit here.
 *
 * Glyphs are NOT stored: `Terminal` draws `$ ` before a `cmd` and `✔ ` before
 * an `ok` line, and `AgentChat` draws the ✔ of a checklist. Store the words,
 * let the component draw the mark.
 *
 * Sources (kit repo): README.md "Getting started", packages/kit-tools/bin/bootstrap.{sh,mjs},
 * scripts/install.sh, packages/kit-tools/bin/detach.sh, .claude/skills/rf-{start,setup,adapt,provision}/SKILL.md,
 * packages/kit-tools/bin/provision.ts, SETUP.md Part 1 and Part 3.
 */
import { INSTALL_SH_URL } from './site'

// ---- The front door: one prompt -------------------------------------------

/**
 * The prompt the kit's README leads with, verbatim, line breaks included. Pasted into Claude Code
 * in the folder where you keep your projects, it clones the kit and runs the `rf-start` skill:
 * detach, setup, the design conversation (`rf-design`), then the rename (`rf-adapt`).
 */
export const START_PROMPT = [
	'I want to build an app with Rocketflare.',
	'Clone https://github.com/rocketflare-dev/rocketflare into a folder I name',
	'(default my-app), read its CLAUDE.md, then run the rf-start skill with me.',
	"Follow its steps in order, and don't settle anything about the app's",
	'design until it asks.',
]
/** The skill the prompt runs. */
export const START_SKILL = '/rf-start'
/** The whole of `rf-start`, start to signed-off design and renamed app (its §0). */
export const START_DURATION = '20 to 40 minutes'
/** What `rf-start` does, in order (`.claude/skills/rf-start/SKILL.md`), in plain words. */
export const START_STEPS = [
	{ title: 'Makes the copy yours', text: 'Starts your own history, with a note of which Rocketflare release it came from.' },
	{ title: 'Gets it running', text: 'Checks what your computer needs and sorts out one missing piece at a time.' },
	{ title: 'Asks about your app', text: 'Who uses it, the words you use, what AI should do, and what to build first.' },
	{ title: 'Shows you the design', text: 'As pages in your colours, to read and change before anything is built.' },
	{ title: 'Gives it your name', text: 'Your app’s name replaces Rocketflare’s all the way through.' },
	{ title: 'Tells you what’s next', text: 'Type /rf-build Stage 1, and it builds the first stage step by step.' },
]

// ---- Getting a copy -------------------------------------------------------

/** The directory every example clones into. */
export const APP_DIR = 'myapp'
/** The by-hand clone, as the kit's README writes it: a full clone, detached on the next line. */
export const CLONE_CMD = `git clone https://github.com/rocketflare-dev/rocketflare.git ${APP_DIR} && cd ${APP_DIR}`
/**
 * Your history starts here. `packages/kit-tools/bin/detach.sh` records the kit commit in
 * `.rocketflare.json`, then replaces the kit's history with one commit, "Start from Rocketflare".
 * The installer, `/rf-start` and `/rf-setup` all run the same script.
 */
export const DETACH_CMD = 'bash packages/kit-tools/bin/detach.sh'
/** Both of the above, as a terminal transcript. */
export const CLONE_LINES = [{ cmd: CLONE_CMD }, { cmd: DETACH_CMD }]

/** Clones, detaches the kit's history, then runs the bootstrap. */
export const INSTALL_CMD = `curl -fsSL ${INSTALL_SH_URL} | bash -s -- ${APP_DIR}`

// ---- The bootstrap --------------------------------------------------------

export const BOOTSTRAP_CMD = 'bash packages/kit-tools/bin/bootstrap.sh'
/** The same script once dependencies exist; re-running is always safe. */
export const BOOTSTRAP_RERUN_CMD = 'pnpm bootstrap'

/** The one dev server: the UI, the API and the Worker inside Vite, on one port (`DEV_PORT`). */
export const APP_URL = 'http://localhost:3000'

/** The demo owner the bootstrap signs you in as (`pnpm seed --demo`). */
export const DEMO = {
	ownerEmail: 'owner@example.test',
	ownerName: 'Olivia Bennett',
	org: 'Acme Logistics',
} as const

/** The dev-only auto-login the bootstrap opens at the end (the script URL-encodes the address, so `%40`). */
export const LOGIN_URL = `${APP_URL}/login?as=${encodeURIComponent(DEMO.ownerEmail)}`

export interface BootstrapStep {
	/** The word the script prints after `n/10`. */
	name: string
	/** The same step in plain words, for a checklist. */
	plain: string
	/** What the script prints after the name, where it is worth quoting. */
	verify?: string
}

/** In order; the script prints `✔ 1/10 toolchain` … `✔ 10/10 run`. */
export const BOOTSTRAP_STEPS: BootstrapStep[] = [
	{ name: 'toolchain', plain: 'Checked Node 26, pnpm and Docker, and installed what was missing' },
	{ name: 'install', plain: 'Installed the dependencies' },
	{ name: 'secrets', plain: 'Wrote the local secrets file with a fresh encryption key' },
	{ name: 'database', plain: 'Started Postgres in Docker' },
	{ name: 'migrate', plain: 'Created the database schema' },
	{
		name: 'plugins',
		plain: 'Checked for plugins to install: a fresh copy has none; analytics is one command away',
		verify: 'no defaultPlugins declared — nothing to install',
	},
	{ name: 'seed', plain: 'Seeded a demo organisation with people, documents and activity' },
	{ name: 'cloudflare', plain: 'Checked the free Cloudflare login the built-in AI needs (or turned that off with --offline)' },
	{ name: 'cli', plain: 'Signed the command-line tool in' },
	{ name: 'run', plain: 'Started the app on :3000: the interface, the API and the Worker in one dev server' },
]

/** `1/10 toolchain` — what the script prints for step `i`, minus the ✔. */
export const bootstrapLine = (i: number) => {
	const step = BOOTSTRAP_STEPS[i]
	const label = `${i + 1}/${BOOTSTRAP_STEPS.length} ${step.name.padEnd(10)}`
	return (step.verify ? `${label} ${step.verify}` : label).trimEnd()
}

/** The last line the script prints before it opens the browser (minus the ✔). */
export const BOOTSTRAP_READY_LINE = `ready  ${LOGIN_URL}`
export const BOOTSTRAP_EXPECT = `Opens ${APP_URL}, signed in`

export interface Flag {
	flag: string
	what: string
}

/** `bash packages/kit-tools/bin/bootstrap.sh --help`, in the same order. */
export const BOOTSTRAP_FLAGS: Flag[] = [
	{ flag: '--yes', what: 'Never prompt; a missing Cloudflare login exits 5 instead of asking.' },
	{ flag: '--offline', what: 'No Cloudflare account: the local Worker runs without Workers AI (a setting in the local secrets file; no tracked file changes). Chat, agents and embeddings then need a key or a tenant provider.' },
	{ flag: '--online', what: 'Use Workers AI locally; fails if wrangler is not logged in.' },
	{ flag: '--no-dev', what: 'Stop after step 8 and print the commands to run next.' },
	{ flag: '--no-demo', what: 'Seed the organisation and accounts, but no demo data.' },
	{ flag: '--no-plugins', what: "Skip the plugins step: do not install the default plugins listed in the copy's manifest. A fresh kit lists none, so this only matters in an app that declares its own." },
	{ flag: '--no-install', what: 'Skip the install step when the caller has just installed; still checks that wrangler is there.' },
	{ flag: '--share-db', what: 'Accepted and ignored: every checkout now gets its own database.' },
	{ flag: '--no-open', what: 'Do not open the browser once the server answers.' },
	{ flag: '--as <email>', what: 'The seeded account to sign in as (default owner@example.test).' },
	{ flag: '--db-url <url>', what: 'Use an existing Postgres, such as a Neon branch, instead of the Docker one: no Docker checks, the URL is written to the local secrets file, and the seed may write to it.' },
	{ flag: '--driver neon|postgres', what: 'The local database driver. Default: what the local secrets file already says, else neon for a Neon --db-url, else postgres to the Docker database.' },
	{ flag: '--check', what: 'Read-only preflight (the same as pnpm preflight): toolchain, secrets, database, Cloudflare, dev status.' },
	{ flag: '--verbose', what: "Stream every child's output." },
]

/** The four flags worth a table on the page. */
export const BOOTSTRAP_FLAGS_SHORT = ['--offline', '--no-demo', '--no-dev', '--check'].map(
	(f) => BOOTSTRAP_FLAGS.find((x) => x.flag === f)!,
)

export const BOOTSTRAP_EXIT_CODES: { code: number; meaning: string }[] = [
	{ code: 0, meaning: 'ok' },
	{ code: 1, meaning: 'a step failed' },
	{ code: 2, meaning: 'usage' },
	{ code: 3, meaning: 'prerequisite missing' },
	{ code: 4, meaning: 'port or container held by another checkout' },
	{ code: 5, meaning: 'Cloudflare login required' },
]

// ---- The agent path -------------------------------------------------------

export const AGENT_NAME = 'Claude Code'
/** The coding agents an app can be built with, in a sentence. The kit's skills are written for the first. */
export const AGENTS_OR = 'Claude Code, Codex, OpenCode, Cursor or Pi'
/** The title of the window the start prompt is shown in: any of them takes it. */
export const PROMPT_TITLE = 'Paste into your coding agent'
/** What you type in the cloned folder to open it in Claude Code. */
export const AGENT_CLI_CMD = 'claude'
export const AGENT_PROMPT = 'Help me set up this project'

/**
 * The skills the kit ships in `.claude/skills/`, as you type them. All prefixed `rf-` so they are
 * unambiguous next to whatever else is installed, and so `/rf-upgrade` cannot be mistaken for
 * upgrading dependencies.
 */
export const SKILLS = {
	start: START_SKILL,
	setup: '/rf-setup',
	adapt: '/rf-adapt <slug> "Your App"',
	build: '/rf-build Stage 1',
	provision: '/rf-provision',
	upgrade: '/rf-upgrade',
	plugin: '/rf-plugin',
} as const

// ---- Staying current ------------------------------------------------------

/**
 * The record that keeps a copy connected to the kit: which release and commit the app came from,
 * where the kit's repository is, and the names the rename gave it. With the release's own
 * `packages/kit-tools/release.json` (a hash of every kit package file) it is all an upgrade needs
 * to tell the kit's bytes from the app's edits. Deleting it costs an app the upgrade path.
 */
export const KIT_MANIFEST_FILE = '.rocketflare.json'
/** Plans a later 1.x release: writes only under `.upgrade/` and says what `--apply` would do. */
export const UPGRADE_PLAN_CMD = 'pnpm kit:upgrade'
/** Applies the plan. The skill above drives both and settles what is left. */
export const UPGRADE_CMD = 'pnpm kit:upgrade --apply'
/** Where the porting notes live in a copy, and in the kit. */
export const UPGRADE_NOTES_DIR = 'docs/upgrades/'

// ---- By hand (SETUP.md Part 1) --------------------------------------------

export interface HandStep {
	title: string
	/** Commands, one per line in the terminal. */
	cmds: string[]
	/** Anything to do that is not a command. */
	note?: string
	/** The line that proves the step worked. */
	verify: string
}

export const BY_HAND_STEPS: HandStep[] = [
	{
		title: 'Install',
		cmds: ['corepack enable && pnpm install'],
		verify: 'pnpm -v prints 10.x and the install exits 0.',
	},
	{
		title: 'Local secrets',
		cmds: ['cp apps/web/.dev.vars.example apps/web/.dev.vars', 'openssl rand -hex 32'],
		note: 'Paste the random value as OAUTH_ENCRYPTION_KEY in apps/web/.dev.vars. Leave every optional key blank.',
		verify: 'The OAUTH_ENCRYPTION_KEY line has a 64-character value.',
	},
	{
		title: 'Database',
		cmds: ['pnpm dev:db:up && pnpm db:migrate'],
		verify: 'It ends with the number of migrations applied and no error.',
	},
	{
		title: 'Demo data',
		cmds: ['pnpm seed --demo'],
		verify: `It lists the seeded accounts (${DEMO.ownerEmail} among them) and prints one API key.`,
	},
	{
		title: 'Run it',
		cmds: ['pnpm dev'],
		verify: `It prints one URL, and ${APP_URL} shows the sign-in page.`,
	},
	{
		title: 'Sign in',
		cmds: [],
		note: `Open ${APP_URL}. Press the Owner quick-login button, or enter ${DEMO.ownerEmail} and open the magic link printed in the terminal (no email provider is configured, so links are logged, not sent).`,
		verify: `You land on Home as ${DEMO.ownerName}, owner of ${DEMO.org}.`,
	},
	{
		title: 'The command line',
		cmds: [`pnpm cli login --server ${APP_URL}`, 'pnpm cli whoami'],
		verify: 'whoami prints your email, the organisation and a key prefix.',
	},
	{
		title: 'Tests',
		cmds: ['pnpm gate'],
		verify: 'Verify, lint, typecheck, test and build all pass. The test step starts its own database and ends with the driver conformance pass under Neon.',
	},
]

// ---- Deploying (the /rf-provision skill, SETUP.md Part 3) -----------------

export interface DeployAccount {
	name: string
	/** Why this account, in plain words. */
	role: string
	/** The plan or condition the kit needs. */
	plan?: string
	/** What to mint in its dashboard. */
	token: string
	/** Anything else to collect there that is not the token. */
	also?: string
	/** Where to create the account. */
	signupUrl: string
	/** Extra links that belong to the "before anything" step (plan, domain). */
	links?: { label: string; url: string }[]
	/** What to do in that account before minting anything — the kit cannot do this part. */
	first: string
	/** The variables the kit reads (from apps/web/.provision.env, or the environment in CI). */
	envVars: string[]
}

export const DEPLOY_ACCOUNTS: DeployAccount[] = [
	{
		name: 'Cloudflare',
		signupUrl: 'https://dash.cloudflare.com/sign-up',
		links: [
			{ label: 'Upgrade to Workers Paid', url: 'https://dash.cloudflare.com/?to=/:account/workers/plans' },
			{ label: 'Register a domain', url: 'https://dash.cloudflare.com/?to=/:account/domains/register' },
			{ label: 'Or add a domain you own', url: 'https://dash.cloudflare.com/?to=/:account/add-site' },
		],
		role: 'runs the app',
		plan: 'Workers Paid: Workflows (and Hyperdrive, if you use it) need it',
		token: 'an API token',
		first:
			'Create the account and put it on Workers Paid. Then add the domain you want the app on: register it there, or move its DNS there. The app’s hostnames and the email DNS records are created in that zone. No domain yet? Staging gets a workers.dev address and email is skipped.',
		/** Not on the token page: it sits in the right-hand column of the Workers & Pages overview. */
		also: 'your account id is in the right-hand column of the Workers & Pages overview',
		envVars: ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID'],
	},
	{
		name: 'Neon',
		signupUrl: 'https://console.neon.tech/signup',
		role: 'hosts the Postgres database',
		first: 'Create the account. The free tier is enough for the two branches the kit makes.',
		token: 'an API key',
		envVars: ['NEON_API_KEY'],
	},
	{
		name: 'Resend',
		signupUrl: 'https://resend.com/signup',
		role: 'sends the sign-in and invitation emails',
		plan: 'optional: skip it with --skip-email and links are logged instead',
		first: 'Create the account. You will verify the same domain here; the free tier is enough.',
		token: 'an API key (full access)',
		envVars: ['RESEND_API_KEY'],
	},
]

/** The four variables, in the order the script reads them. */
export const DEPLOY_VARS = DEPLOY_ACCOUNTS.flatMap((a) => a.envVars)

/** Prompts for each token with hidden input, checks it against the vendor, writes the file. */
export const PROVISION_TOKENS_CMD = 'pnpm provision tokens'
/** Git-ignored, mode 0600; the environment overrides it (CI). Never .dev.vars — wrangler dev would hand account tokens to the Worker. */
export const PROVISION_ENV_FILE = 'apps/web/.provision.env'

export const PROVISION_CMD = 'pnpm provision all'
export const PROVISION_SKIP_EMAIL_FLAG = '--skip-email'

export interface ProvisionPhase {
	/** The phase name as `pnpm provision <phase>` takes it. */
	name: string
	/** What it does, in plain words. */
	plain: string
}

/** `pnpm provision all`, in order; each phase ends in one `Verify:` line. */
export const PROVISION_PHASES: ProvisionPhase[] = [
	{ name: 'preflight', plain: 'checks the tokens, the tools, the accounts, and that your domain is on Cloudflare' },
	{ name: 'email create', plain: 'creates the sending domain on Resend and its DNS records on Cloudflare' },
	{ name: 'neon', plain: 'creates the Neon project with a staging branch' },
	{ name: 'cloudflare', plain: 'creates KV, the queue and the R2 bucket (and Hyperdrive, for the postgres driver), and writes their ids into both wrangler files' },
	{ name: 'migrate', plain: 'runs the migrations on each branch' },
	{ name: 'github', plain: 'sets the GitHub environment secrets' },
	{ name: 'urls', plain: 'sets the app URL and routes in each wrangler file' },
	{ name: 'deploy staging', plain: 'deploys staging and checks it answers' },
	{ name: 'secrets', plain: 'sets the Worker secrets, over stdin, never on disk' },
	{ name: 'email verify', plain: 'verifies the domain and mints the sending key' },
]

/** The word every phase ends on. */
export const PROVISION_VERIFY_WORD = 'Verify:'
