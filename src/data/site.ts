/** Every external destination the site links to, in one place. */
export const GITHUB_URL = 'https://github.com/rocketflare-dev/rocketflare'
/** Rocketpod: the same kit on Node, Postgres and S3 (`/rocketpod/`). */
export const ROCKETPOD_GITHUB_URL = 'https://github.com/rocketflare-dev/rocketpod'
/** Rocketpod's latest release, shown beside Rocketflare's. Update it when a port ships. */
export const ROCKETPOD_VERSION = '0.46.4'
export const DRIZZLE_CUBE_URL = 'https://try.drizzle-cube.dev'

const DOCS = `${GITHUB_URL}/blob/main`
export const CONCEPTS_URL = `${DOCS}/docs/CONCEPTS.md`
export const SETUP_URL = `${DOCS}/SETUP.md`
export const ADAPTING_URL = `${DOCS}/.claude/skills/rf-adapt/adapting.md`
export const DEPLOY_URL = `${DOCS}/docs/DEPLOY.md`
export const CHANGELOG_URL = `${DOCS}/CHANGELOG.md`
/** The 1.x porting notes, one per release from 1.0.0 on. */
export const UPGRADES_URL = `${GITHUB_URL}/tree/main/docs/upgrades`
/** How a 0.x app reaches 1.0: a replant onto a fresh tree, not an upgrade. */
export const REPLANT_URL = `${DOCS}/docs/REPLANT.md`
/** The 0.x porting notes live on the kit's `0.52` maintenance branch; `main` starts at 1.0.0. */
const DOCS_0X = `${GITHUB_URL}/blob/0.52`
export const UPGRADES_0X_URL = `${GITHUB_URL}/tree/0.52/docs/upgrades`
/** The roll-up that takes a copy on 0.46.1 to 0.49.0 in one document. */
export const ROLLUP_047_049_URL = `${DOCS_0X}/docs/upgrades/rollups/0.47-0.49.md`
/** One release's porting note — what changed and how to bring it into a copy. */
export const upgradeNote = (version: string) =>
	`${version.startsWith('0.') ? DOCS_0X : DOCS}/docs/upgrades/${version}.md`

/** SETUP.md parts, by their GitHub heading anchors. */
export const SETUP_PART1_URL = `${SETUP_URL}#part-1--first-run-local-ready`
export const SETUP_PART3_URL = `${SETUP_URL}#part-3--cloudflare-deploy-config`

/** The one-line installer: served from the site, canonical in the repo — link the source, not the copy. */
export const INSTALL_SH_URL = 'https://rocketflare.dev/install.sh'
export const INSTALL_SH_SOURCE_URL = `${DOCS}/scripts/install.sh`

/** Where the agent path starts. */
export const CLAUDE_CODE_URL = 'https://claude.com/claude-code'

/** Where each deploy token is minted (the Get Started page's "three accounts"). */
export const CLOUDFLARE_TOKENS_URL = 'https://dash.cloudflare.com/profile/api-tokens'
export const NEON_API_KEYS_URL = 'https://console.neon.tech/app/settings/api-keys'
export const RESEND_API_KEYS_URL = 'https://resend.com/api-keys'

/** A section of docs/CONCEPTS.md, by its GitHub heading anchor. */
export const concept = (anchor: string) => `${CONCEPTS_URL}#${anchor}`

/** Rocketflare Launch — the company console the /launch/ overview describes. */
export const LAUNCH_GITHUB_URL = 'https://github.com/rocketflare-dev/rocketflare-launch'
/** The Launch meta-kit: the smallest app that conforms to the Launch kit contract, to fork. */
export const LAUNCH_KIT_URL = 'https://github.com/rocketflare-dev/launch-kit'
/** Having us operate and support a deployed app. */
export const SALES_EMAIL = 'sales@rocketflare.dev'
export const OPERATE_CONTACT_URL = `mailto:${SALES_EMAIL}?subject=Running%20our%20app`
/** Commercial plugins and partner support. */
export const PARTNER_CONTACT_URL = 'mailto:partners@rocketflare.dev?subject=Becoming%20a%20Rocketflare%20partner'
/** Security contact: where to request a run's detailed report (individual issues are not published). */
export const SECURITY_EMAIL = 'security@rocketflare.dev'
export const SECURITY_CONTACT_URL = `mailto:${SECURITY_EMAIL}`
export const LAUNCH_CONTACT_URL = 'mailto:clifton@guidemode.dev?subject=Rocketflare%20Launch'
/** Who runs the Echo service, named on its legal pages (/echo/privacy/, /echo/terms/, /echo/delete-account/). */
export const PRIVACY_EMAIL = 'privacy@rocketflare.dev'
export const PRIVACY_CONTACT_URL = `mailto:${PRIVACY_EMAIL}`
export const DELETE_ACCOUNT_URL = `mailto:${PRIVACY_EMAIL}?subject=Delete%20my%20Echo%20account`
export const DELETE_DATA_URL = `mailto:${PRIVACY_EMAIL}?subject=Delete%20some%20of%20my%20Echo%20data`
export const REPORT_ABUSE_URL = `mailto:${PRIVACY_EMAIL}?subject=Echo%20abuse%20report`
export const ECHO_URL = 'https://echo.rocketflare.dev'
/** Our own community channel in Echo: its public page, for joining and for signing in again. The address never changes. */
export const COMMUNITY_URL = `${ECHO_URL}/community/rocketflare-community`
export const ECHO_GITHUB_URL = 'https://github.com/rocketflare-dev/echo'
export const ECHO_RELEASES_URL = `${ECHO_GITHUB_URL}/releases/latest`
export const ECHO_LICENSE_URL = `${ECHO_GITHUB_URL}/blob/main/LICENSE`
export const ECHO_SETUP_URL = `${ECHO_GITHUB_URL}/blob/main/SETUP.md`
export const COMPANY = {
	name: 'Guidemode Limited',
	number: '16839248',
	address: 'The Old Post Office, 41-43 Market Place, Chippenham, Wiltshire, SN15 3HR',
}

/** A new GitHub issue in the plugins repository, opened on its plugin-request form. */
export const PLUGIN_REQUEST_URL = 'https://github.com/rocketflare-dev/rocketflare-plugins/issues/new?template=plugin-request.yml'

/** The public plugins repository. */
export const PLUGINS_GITHUB_URL = 'https://github.com/rocketflare-dev/rocketflare-plugins'

/**
 * The kit release whose security docs (docs/THREAT-MODEL.md, .claude/skills/rf-security/guide.md, SECURITY.md)
 * `npm run sync:security` vendors by default. They render at /security/<doc>/ and are never linked
 * on GitHub. Move the tag, re-sync and commit when a later release changes them.
 */
export const SECURITY_DOCS_TAG = '1.16.0'
/** GitHub private vulnerability reporting, one form per repository. */
export const REPORT_KIT_VULN_URL = `${GITHUB_URL}/security/advisories/new`
export const REPORT_PLUGINS_VULN_URL = `${PLUGINS_GITHUB_URL}/security/advisories/new`
/** The audit skill /rf-security is built on (MIT, vendored at a pinned commit). */
export const CLOUDFLARE_AUDIT_SKILL_URL = 'https://github.com/cloudflare/security-audit-skill'

/** houston: logs, traces, metrics, issues and monitors for any app, self-hosted on Cloudflare (the /houston/ page). */
export const HOUSTON_GITHUB_URL = 'https://github.com/rocketflare-dev/houston'
const HOUSTON_DOCS = `${HOUSTON_GITHUB_URL}/blob/main`
export const HOUSTON_SELF_HOST_URL = `${HOUSTON_DOCS}/docs/self-host.md`
export const HOUSTON_SENDING_DATA_URL = `${HOUSTON_DOCS}/docs/sending-data.md`
export const HOUSTON_CLI_DOCS_URL = `${HOUSTON_DOCS}/docs/cli.md`
export const HOUSTON_OTEL_DOCS_URL = `${HOUSTON_DOCS}/otel/README.md`
export const HOUSTON_CLI_NPM_URL = 'https://www.npmjs.com/package/@rocketflare/houston'
export const HOUSTON_OTEL_NPM_URL = 'https://www.npmjs.com/package/@rocketflare/houston-otel'

/** Where an app proposes a change back to the kit: an issue, or a pull request by CONTRIBUTING. */
export const KIT_ISSUE_URL = `${GITHUB_URL}/issues/new`
export const CONTRIBUTING_URL = `${DOCS}/CONTRIBUTING.md`
