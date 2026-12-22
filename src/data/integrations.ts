/**
 * The Integrations section: its overview, one page per kind of integration, and the developer's
 * guide, in reading order. The section's sub-navigation (IntegrationsNav.astro) and the overview's
 * "Kinds of integration" cards read this list. Each page is also a row in `pages.ts` (titles,
 * descriptions, the sitemap and llms.txt); this file adds only what the section needs.
 */
export interface IntegrationSectionPage {
	path: string
	/** The short label in the section's navigation. */
	nav: string
	/** The card's title on the overview. */
	card: string
	/** One plain sentence for the card. */
	blurb: string
	/** A ConceptIcon name. */
	icon: string
	tone: 'blue' | 'purple' | 'orange' | 'cyan' | 'red' | 'green' | 'yellow'
	/** Whether it is a kind of integration (a card on the overview) or a page about them all. */
	kind: boolean
}

export const INTEGRATION_SECTION: IntegrationSectionPage[] = [
	{
		path: '/integrations/',
		nav: 'Overview',
		card: 'Overview',
		blurb: 'Why integrations matter and what the kit solves for every one of them.',
		icon: 'plug',
		tone: 'green',
		kind: false,
	},
	{
		path: '/integrations/services/',
		nav: 'Connect a service',
		card: 'Connect a service',
		blurb: 'A CRM, a calendar or an accounting package, connected with a key or a sign-in, for the organisation or for each person.',
		icon: 'link',
		tone: 'blue',
		kind: true,
	},
	{
		path: '/integrations/ai-tools/',
		nav: 'AI tool connections',
		card: 'AI tool connections',
		blurb: 'An admin adds a vendor’s MCP server and decides, tool by tool, what the assistant may use without asking.',
		icon: 'robot',
		tone: 'purple',
		kind: true,
	},
	{
		path: '/integrations/mcp-in-code/',
		nav: 'MCP in your own code',
		card: 'MCP in your own code',
		blurb: 'Call a vendor’s MCP tools from a workflow, or ship the vendor with the app and set approval per tool.',
		icon: 'terminal',
		tone: 'cyan',
		kind: true,
	},
	{
		path: '/integrations/webhooks-in/',
		nav: 'Updates from a service',
		card: 'Updates from a service',
		blurb: 'A service tells the app when something changes, and an agent can start work on it straight away.',
		icon: 'inbox',
		tone: 'orange',
		kind: true,
	},
	{
		path: '/integrations/webhooks-out/',
		nav: 'Sending to a service',
		card: 'Sending to a service',
		blurb: 'The app tells another service when something happens, with a switch, a delivery log and Replay for the admin.',
		icon: 'bolt',
		tone: 'yellow',
		kind: true,
	},
	{
		path: '/integrations/approvals/',
		nav: 'Approvals in chat',
		card: 'Approvals in chat',
		blurb: 'Before the assistant changes anything in another system, the person sees what it will send and says yes or no.',
		icon: 'message',
		tone: 'red',
		kind: true,
	},
	{
		path: '/integrations/build/',
		nav: 'Build an integration',
		card: 'Build an integration',
		blurb: 'The skill, the scaffold, a worked example and its tests.',
		icon: 'puzzle',
		tone: 'green',
		kind: false,
	},
]

export const INTEGRATION_KINDS = INTEGRATION_SECTION.filter((p) => p.kind)

export const integrationSectionPage = (path: string) => INTEGRATION_SECTION.find((p) => p.path === path)
