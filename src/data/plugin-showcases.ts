/**
 * The richer story a commercial plugin tells: a sub-navigation of its key features, each with its
 * own screenshot. The facts (version, kit range, packages) stay in plugins.ts; a commercial plugin has
 * no public README to sync, so this file is where its long-form copy lives.
 *
 * A plugin with an entry here gets the showcase layout on /plugins/<id>/ and the wide card on
 * /plugins/. Every claim must be true of the plugin as released, and no field may name its private
 * repository. Each screenshot is a row in src/assets/screens/MANIFEST.md.
 */
import type { ImageMetadata } from 'astro'
import desktopChatDark from '../assets/screens/desktop-chat.dark.png'
import desktopChatLight from '../assets/screens/desktop-chat.light.png'
import desktopHomeDark from '../assets/screens/desktop-home.dark.png'
import desktopHomeLight from '../assets/screens/desktop-home.light.png'
import desktopRunDark from '../assets/screens/desktop-run.dark.png'
import desktopRunLight from '../assets/screens/desktop-run.light.png'
import desktopSignInLight from '../assets/screens/desktop-sign-in.light.png'
import mobileChats from '../assets/screens/m-mobile-chats.light.png'
import mobileChatOffline from '../assets/screens/m-mobile-chat-offline.light.png'
import mobileChatsOffline from '../assets/screens/m-mobile-chats-offline.light.png'
import mobileHome from '../assets/screens/m-mobile-home.light.png'
import mobileInbox from '../assets/screens/m-mobile-inbox.light.png'
import mobileMore from '../assets/screens/m-mobile-more.light.png'
import mobilePreviewOpen from '../assets/screens/m-mobile-preview-open.light.png'
import mobilePreviewStart from '../assets/screens/m-mobile-preview-start.light.png'
import mobileRequest from '../assets/screens/m-mobile-request.light.png'
import portalAccessDark from '../assets/screens/portal-access.dark.png'
import portalAccessLight from '../assets/screens/portal-access.light.png'
import portalAudiencesDark from '../assets/screens/portal-audiences.dark.png'
import portalAudiencesLight from '../assets/screens/portal-audiences.light.png'
import portalDirectoryLight from '../assets/screens/portal-directory.light.png'
import portalFirmLight from '../assets/screens/portal-firm.light.png'
import portalFirmPhoneLight from '../assets/screens/m-portal-firm.light.png'
import portalInviteLight from '../assets/screens/portal-invite.light.png'
import portalOrgDark from '../assets/screens/portal-org.dark.png'
import portalOrgLight from '../assets/screens/portal-org.light.png'
import portalPreviewLight from '../assets/screens/portal-preview.light.png'
import portalPricesLight from '../assets/screens/portal-prices.light.png'
import portalPricesSilverLight from '../assets/screens/portal-prices-silver.light.png'
import portalTeamLight from '../assets/screens/portal-team.light.png'
import ssoConnectionDark from '../assets/screens/sso-connection.dark.png'
import ssoConnectionLight from '../assets/screens/sso-connection.light.png'
import ssoDomainsDark from '../assets/screens/sso-domains.dark.png'
import ssoDomainsLight from '../assets/screens/sso-domains.light.png'
import ssoLoginDark from '../assets/screens/sso-login.dark.png'
import ssoLoginLight from '../assets/screens/sso-login.light.png'
import ssoScimDark from '../assets/screens/sso-scim.dark.png'
import ssoScimLight from '../assets/screens/sso-scim.light.png'
import sitesBuildDark from '../assets/screens/sites-build.dark.png'
import sitesBuildLight from '../assets/screens/sites-build.light.png'
import sitesEditorDark from '../assets/screens/sites-editor.dark.png'
import sitesEditorLight from '../assets/screens/sites-editor.light.png'
import sitesElementsDark from '../assets/screens/sites-elements.dark.png'
import sitesElementsLight from '../assets/screens/sites-elements.light.png'
import sitesFormsDark from '../assets/screens/sites-forms.dark.png'
import sitesFormsLight from '../assets/screens/sites-forms.light.png'
import sitesLanguageDark from '../assets/screens/sites-language.dark.png'
import sitesLanguageLight from '../assets/screens/sites-language.light.png'
import sitesPaletteDark from '../assets/screens/sites-palette.dark.png'
import sitesPaletteLight from '../assets/screens/sites-palette.light.png'
import sitesPagesDark from '../assets/screens/sites-pages.dark.png'
import sitesPagesLight from '../assets/screens/sites-pages.light.png'
import sitesPublicLight from '../assets/screens/sites-public.light.png'
import sitesPublishDark from '../assets/screens/sites-publish.dark.png'
import sitesPublishLight from '../assets/screens/sites-publish.light.png'

export interface ShowcaseShot {
	light: ImageMetadata
	dark: ImageMetadata
	alt: string
	/** The address in the browser frame. Left out, the picture is a window already and gets no frame. */
	url?: string
}

export interface ShowcaseFeature {
	/** The section's `#anchor`. */
	id: string
	/** The label in the sub-navigation: one or two words. Left out, the section belongs to the one above it. */
	nav?: string
	title: string
	lede: string
	/** Each may hold inline HTML (`<code>`). */
	points: string[]
	shot?: ShowcaseShot
	/** Two screenshots of the same thing side by side, under the copy, in place of `shot`. */
	pair?: { shot: ShowcaseShot; caption: string }[]
	/** A phone-width capture, drawn beside the copy with no browser around it, in place of `shot`. */
	phone?: ShowcaseShot
	/** Two phone-width captures side by side, beside the copy, in place of `shot`. */
	phones?: { shot: ShowcaseShot; caption: string }[]
	/** Short named items in a grid, in place of `points`. Each text may hold inline HTML. */
	cards?: { title: string; text: string }[]
}

export interface ShowcaseOverview {
	title: string
	lede: string
	/** Who it is for: a glyph `ConceptIcon` draws, a name and an example. */
	uses: { icon: string; title: string; text: string }[]
	/** The portal diagram and the words above it. */
	diagram?: { title: string; text: string }
}

export interface PluginShowcase {
	/** The hero's headline claim, one line. */
	headline: string
	/** The hero's picture, also the card's on /plugins/: a screenshot, or three phone captures. */
	hero: ShowcaseShot | { phones: ShowcaseShot[] }
	/** Three or four short phrases for the card on /plugins/. */
	highlights: string[]
	/** What it is and who it suits, before the features, with a diagram if it has one. */
	overview?: ShowcaseOverview
	features: ShowcaseFeature[]
	/** Identity providers, and what backs the claim for each. Absent, the table is left out. */
	providers?: { name: string; status: string }[]
	/**
	 * The labels of that table, when it is not a list of identity providers: its sub-navigation
	 * entry, its heading and its first column. Absent, it reads Providers / What it has been tried
	 * against / Provider.
	 */
	tried?: { nav: string; title: string; column: string }
	/** What the plugin does not bring yet and a partner can build: they have its code. */
	addYourself: string[]
	/** How it behaves, where that could surprise somebody. Nothing here is a missing feature. */
	goodToKnow?: string[]
	/** HTML: what to do after the install, appended to the "Getting it" paragraph. */
	afterInstall?: string
}

const APP = 'app.acme-logistics.example'

const ssoLogin: ShowcaseShot = {
	light: ssoLoginLight,
	dark: ssoLoginDark,
	alt: 'The sign-in page: a work email field with a Sign in with SSO button above the email link form.',
	url: `${APP}/login`,
}

const SITES_APP = 'app.pellorin.example'

const sitesEditor: ShowcaseShot = {
	light: sitesEditorLight,
	dark: sitesEditorDark,
	alt: 'The page editor on an About page: the outline on the left, the Hero block selected on the canvas, and its heading, rich-text body and button fields in the panel on the right.',
	url: `${SITES_APP}/sites/www/pages/…/en`,
}

const PARTNER_SITE = 'partners.pellorin.example'

/** The public site has one theme, so both sides of a frame hold the same capture. */
const onSite = (image: ImageMetadata, path: string, alt: string): ShowcaseShot => ({ light: image, dark: image, alt, url: `${PARTNER_SITE}${path}` })

const portalAudiences: ShowcaseShot = {
	light: portalAudiencesLight,
	dark: portalAudiencesDark,
	alt: 'The Audiences grid of a site: Silver, Gold and Platinum tiers as rows, and Firm managers, Senior partners and Trade prices as columns. Senior partners has Gold and Platinum ticked, and Trade prices all three.',
	url: `${SITES_APP}/sites/partners?tab=audiences`,
}

const portal: PluginShowcase = {
	headline: 'Give the people outside your team a place to sign in, on your own website.',
	hero: onSite(
		portalFirmLight,
		'/firm',
		'The partner site of Pellorin, a fictional maker of harbour buoys, as Isla Moray of Skerry Marine Services sees it: a Gold partner badge, buoys installed, open orders and discount, the firm’s three orders, and an offer to order a new buoy early.'
	),
	highlights: ['Partners, customers or a community', 'Sign-in by emailed link', 'Pages for the people you choose', 'Use only the parts you need'],
	overview: {
		title: 'For the people you work with who aren’t staff',
		lede: 'Partners, customers, members of a club: they need a few pages of their own, not an account in the app your team runs the business on. Portal gives them their own way in, on your website. These are three ways to use it, and yours can be another.',
		uses: [
			{ icon: 'link', title: 'A partner programme', text: 'Installers, resellers or agencies in tiers. Gold firms see an offer that Silver firms don’t, and the public can look up a partner near them.' },
			{ icon: 'building', title: 'A customer portal', text: 'Each customer’s people see their own orders and documents, and nobody else’s. Their admin adds a new colleague without calling you.' },
			{ icon: 'users', title: 'A community or club', text: 'People who join as themselves, with no firm behind them. Let anybody join, look at each request first, or keep it to invitations.' },
		],
		diagram: {
			title: 'Two places to sign in, one set of records',
			text: 'Your team works in the app: they invite people and choose who sees what. Everybody else only ever meets the website. Both use the same records. In this example there are tiers, so a firm you move to Gold sees the Gold pages the next time it opens one.',
		},
	},
	features: [
		{
			id: 'options',
			nav: 'Options',
			title: 'A starting point, not a fixed programme',
			lede: 'Use the parts that suit you and leave out the rest. A part you don’t put on a page isn’t on your website. The pictures below come from one made-up partner programme, Pellorin’s, which happens to use all of them.',
			points: [],
			cards: [
				{ title: 'Firms, people or both', text: 'Partner firms with several people each, members who come alone, or the two side by side.' },
				{ title: 'Joining', text: 'By invitation only, by request, or open to anybody who confirms their address.' },
				{ title: 'Tiers', text: 'Silver and Gold for firms, free and full for members, or none at all. You name them.' },
				{ title: 'A directory', text: 'For partners who want to be found. A customer portal or a private club leaves it out.' },
				{ title: 'Team pages', text: 'Let each firm invite its own people, or keep that with your staff.' },
				{ title: 'The pages', text: 'Yours to design, word and name. Add blocks over your own records, such as orders, courses or events.' },
			],
		},
		{
			id: 'who-sees-what',
			nav: 'Access',
			title: 'One page, different for each visitor',
			lede: 'Take two firms with tiers. Skerry is a Gold partner and Northquay is Silver. They open the same page, and only Skerry’s has the early-access prices on it. Nothing tells Northquay that something is missing.',
			points: [
				'Go by whether somebody is signed in, their tier, the kind of organisation they belong to, whether they manage it, or something your app knows about it, such as its region.',
				'It’s checked each time somebody opens a page. Change a tier, or turn a firm’s access off, and the next page they open follows.',
				'When it isn’t clear who somebody is or where they belong, the page stays closed to them.',
			],
			pair: [
				{
					shot: onSite(portalPricesLight, '/firm/prices', 'The Prices and guides page for a Gold firm: early-access prices for the deep-water buoy at the top, then trade prices and fitting guides.'),
					caption: 'Skerry Marine Services, Gold',
				},
				{
					shot: onSite(portalPricesSilverLight, '/firm/prices', 'The same Prices and guides page for a Silver firm: trade prices and fitting guides, with no early-access prices.'),
					caption: 'Northquay Moorings, Silver',
				},
			],
		},
		{
			id: 'choose',
			title: 'Pick who a page is for as you edit it',
			lede: 'Your editors do this themselves, in the <a href="/plugins/sites/">Sites</a> editor. Select a page or a single block and say who to show it to, or who to hide it from.',
			points: [
				'Name your groups in your own words. “Senior partners” here means Gold and Platinum firms.',
				'Who belongs to a group is a grid of ticks, which you can change without touching a page.',
				'A new tier or group opens nothing until you tick it.',
			],
			shot: {
				light: portalAccessLight,
				dark: portalAccessDark,
				alt: 'The page editor with the early-access price list selected. In the panel on the right, Show to is set to Senior partners and Hide from to Nobody.',
				url: `${SITES_APP}/sites/partners/pages/…/en`,
			},
		},
		{
			id: 'joining',
			nav: 'Joining',
			title: 'An invitation, a link, and they’re in',
			lede: 'You invite somebody, or they ask to join. They open the link in the email and arrive on your website, signed in. After that they ask for a new link whenever they need one.',
			points: [
				'An invitation works once, for seven days, and only for the address you sent it to.',
				'People who belong to no organisation can ask to join. You choose: invitation only, approve each request, or let them confirm their address and come in.',
				'Somebody who opened a page before signing in is taken back to it afterwards.',
				'The sign-in form gives everybody the same answer, so a stranger can’t use it to find out who your customers are.',
			],
			shot: onSite(portalInviteLight, '', 'The page an invitation opens: You’re invited to Pellorin Partners, sent by Ines Calder, for Skerry Marine Services as a member, with an Accept the invitation button.'),
		},
		{
			id: 'team',
			nav: 'Team',
			title: 'If you work with firms, each looks after its own people',
			lede: 'When a partner takes on a new engineer, that isn’t your job. Whoever manages the firm invites them, on your website.',
			points: [
				'Invite colleagues, cancel an invitation, let somebody else manage the firm, or remove somebody who has left.',
				'They only ever reach their own firm.',
				'A firm always keeps somebody in charge: the last one hands over first, or your staff step in.',
			],
			shot: onSite(portalTeamLight, '/firm/team', 'The Your team page for Skerry Marine Services: three people with their job titles, buttons to let somebody manage the firm or remove them, and one open invitation.'),
		},
		{
			id: 'directory',
			nav: 'Directory',
			title: 'A public directory, if you want one',
			lede: 'It suits a programme whose partners want to be found: people look one up on your website, with its tier, what it does and where it works. Without the block on a page, there is no directory.',
			points: [
				'Each firm decides whether to be listed and writes its own entry. Your staff can write one too.',
				'You set the lists of specialities and regions, and can hide any entry.',
				'Make a page for one tier, speciality or region, such as “Installers in the islands”.',
				'It never shows an email address.',
			],
			shot: onSite(portalDirectoryLight, '/installers', 'The public Find an installer page: six fictional firms on cards, each with its tier, a sentence about what it does, its specialities and regions, and a link to its website.'),
		},
		{
			id: 'staff',
			nav: 'Staff',
			title: 'Everything about a firm on one page',
			lede: 'Your team sees who belongs to a firm, who manages it, who was here lately, which invitations are waiting and what the directory says.',
			points: [
				'Turn one person’s access off, or the whole firm’s, with one button.',
				'Search finds a firm by its name or by one of its people.',
				'Owners and admins manage everything. Other staff can look up a firm and never see anybody’s address.',
				'Ask the assistant which firms have access, or who hasn’t been here lately. It can’t invite or remove anybody.',
			],
			shot: {
				light: portalOrgLight,
				dark: portalOrgDark,
				alt: 'The staff page of Skerry Marine Services, a Gold partner with access: three contacts with buttons to change what they can do, one invitation waiting, and the firm’s directory entry, shown to everyone.',
				url: `${SITES_APP}/portal/orgs/…`,
			},
		},
		{
			id: 'preview',
			nav: 'Preview',
			title: 'See the site as a firm sees it',
			lede: 'A partner calls to say a price list is missing. Open the website as their firm and look, without signing in as any of them.',
			points: [
				'A bar along the bottom says whose view it is, and switches between a colleague and somebody who manages the firm.',
				'Nothing can be changed there, and nobody’s personal details are shown.',
				'It works in your browser alone and ends after 30 minutes. Opening one is in the activity log.',
			],
			shot: onSite(portalPreviewLight, '/firm/prices', 'The Prices and guides page in a preview, with a dark bar along the bottom: You are seeing this as Northquay Moorings. Nothing can be changed here.'),
		},
		{
			id: 'blocks',
			nav: 'Blocks',
			title: 'Seven blocks for pages you design',
			lede: 'Place the ones you need on any page of your site, among your own words and pictures. They take on your site’s colours and type, and work on a phone.',
			points: [],
			cards: [
				{ title: 'Sign in', text: 'Asks for an email address and sends a link.' },
				{ title: 'Register', text: 'How somebody with no organisation joins, as your settings say.' },
				{ title: 'Account', text: 'Edit a profile, sign out everywhere, download your data, or leave.' },
				{ title: 'Message', text: 'A note with a button, for signed-in people.' },
				{ title: 'Team', text: 'A firm’s people and invitations, for whoever manages it.' },
				{ title: 'Directory entry', text: 'What the firm says about itself in public.' },
				{ title: 'Public directory', text: 'The firms that chose to be listed.' },
				{ title: 'And your own', text: 'A developer can add blocks over your records, like the orders shown here.' },
			],
			phone: onSite(portalFirmPhoneLight, '/firm', 'The same firm page on a phone: the menu at the top, then Skerry Marine Services with its Gold partner badge, its figures and its orders.'),
		},
		{
			id: 'records',
			nav: 'Records',
			title: 'Already have your partners in the app? Use them',
			lede: 'If your app holds partner firms or customers, in a CRM for instance, portal reads them from there. You don’t keep a second list.',
			points: [
				'The name, tier and whether a firm is active come from your own record each time. Pause a customer there, and its people lose access here.',
				'Contacts, the directory entry and the preview can sit on the pages your app has for partners or customers, so staff have no second section to learn.',
				'With no records of your own yet, portal keeps the firms and their tiers itself.',
				'A developer connects the two: one function that answers for a firm, and the list of tiers. The <code>portal-setup</code> skill walks a coding agent through it.',
			],
		},
		{
			id: 'care',
			nav: 'Privacy',
			title: 'What happens to people’s details',
			lede: 'These are other companies’ staff, so they should be able to see what you hold and leave when they want to.',
			points: [],
			cards: [
				{ title: 'Take a copy', text: 'Anybody can download their data from their account page.' },
				{ title: 'Leave', text: 'They can leave from the same page, even after their access has ended.' },
				{ title: 'Deleted when they go', text: 'Their sessions end, and their profile and any invitation to them are deleted. Their account goes too, unless something else in the app needs it.' },
				{ title: 'Private unless they say so', text: 'A name and job title are public only if the person ticks the box.' },
				{ title: 'No forgotten accounts', text: 'Settings lists the people nobody has seen for 12 months, so you can clear them out.' },
				{ title: 'Kept out of the app', text: 'Their sign-in opens your website and nothing in the staff app.' },
			],
		},
	],
	addYourself: [
		'<strong>Other ways to sign in.</strong> These people sign in with an emailed link. There’s no password, Google or Microsoft button, or company login for them.',
		'<strong>Payments.</strong> It doesn’t sell memberships, take card details or renew anything.',
		'<strong>A place for members to talk.</strong> For a community it covers joining, signing in and members’ pages. It has no forum, comments or messages.',
		'<strong>A longer directory.</strong> A directory page shows up to 100 firms, with no second page and no logos.',
	],
	goodToKnow: [
		'A person belongs to one organisation at most.',
		'Limiting a page doesn’t limit its images and files. Anyone who has the address of one can open it, so don’t put a confidential file there.',
		'The sign-in and register forms need a Cloudflare Turnstile key once the site is live. It checks that a person is asking.',
	],
	afterInstall:
		'It needs the <a href="/plugins/sites/">Sites plugin</a> with at least one site. Run <code>/portal-setup</code>, which asks who these people are, connects the records you have and lists the pages to make.',
}

const sites: PluginShowcase = {
	headline: 'Run the marketing site and the docs from the app you already have.',
	hero: sitesEditor,
	highlights: ['A visual editor inside the app', 'Pages in several languages', 'Pages for some visitors only', 'Blocks and themes in code', 'Skills that copy and migrate a site'],
	features: [
		{
			id: 'editor',
			nav: 'Editor',
			title: 'Edit on the page itself',
			lede: 'Editors work in Puck, inside your app and under its own header: the page as a visitor will see it, with every field beside it.',
			points: [
				'Headings, button labels and rich text are typed straight onto the canvas, and the side panel is still a complete way to edit every field.',
				'Desktop, tablet and phone previews, an outline, and a palette made of the site’s own blocks.',
				'A draft saves about two seconds after each change. When two people save the same page, the second is offered reload or overwrite, and the overwritten draft is kept.',
				'The editor warns when someone else has the same page and language open, and their saved changes appear in yours. It never locks anyone out.',
				'A <strong>Chat</strong> tab beside the page: ask for a change to what’s open, and it appears in the draft.',
			],
			shot: {
				light: sitesPaletteLight,
				dark: sitesPaletteDark,
				alt: 'The editor on a docs site’s home page in tablet preview: the block palette on the left with Hero, Rich text, Image, Columns, Call to action, Form and Language switcher, the Hero block selected on the canvas, and its fields on the right.',
				url: `${SITES_APP}/sites/docs/pages/…/en`,
			},
		},
		{
			id: 'pages',
			nav: 'Pages',
			title: 'Every page and every language at a glance',
			lede: 'One page tree, shared by every language, with each translation’s state on a badge of its own.',
			points: [
				'Add child pages, re-order, move and delete, in every language at once.',
				'A badge opens that translation and says where it stands: a draft, published, published with changes pending, or out of date.',
				'Page templates: save a page as one, start a new page from one, or use the read-only ones a developer declares.',
				'Access by group: owners and admins edit and publish every site, and a member has none until a group is granted <code>edit</code> or <code>publish</code> on that site.',
			],
			shot: {
				light: sitesPagesLight,
				dark: sitesPagesDark,
				alt: 'A site’s Pages tab: four pages, each with an English and a French badge such as Published, Published with changes pending, Out of date, Draft or Missing, and links to the live pages.',
				url: `${SITES_APP}/sites/www?tab=pages`,
			},
		},
		{
			id: 'audiences',
			nav: 'Audiences',
			title: 'Show a page to the people it’s for',
			lede: 'A page, one block on it or a collection entry can be for everyone, for some visitors, or hidden from some.',
			points: [
				'Tick who is in each audience in a grid. “Senior partners” might be the Gold and Platinum firms.',
				'Before you save, you see which published pages change, and whether they open to more people or fewer.',
				'A block somebody may not see isn’t sent to their browser at all, and nothing on the page says it’s missing.',
				'It needs an app that knows who its visitors are. The <a href="/plugins/portal/">Portal plugin</a> gives you that, sign-in included.',
			],
			shot: portalAudiences,
		},
		{
			id: 'publishing',
			nav: 'Publishing',
			title: 'Publish now, later, or after a review',
			lede: 'The Publish menu holds the checks, Publish now, a schedule and Unpublish. A change is live within about a minute.',
			points: [
				'A scheduled publish pins the page as it is, so later edits do not go live with it.',
				'An editor without the right to publish requests a review instead. Publishers are notified, and publish the page or send it back with a comment.',
				'Every published version is kept: open an old one read-only, with the elements it showed at the time, and restore it into the draft.',
				'A signed preview link, on the site’s own host, for someone who cannot sign in. It expires after seven days, can be revoked, and is never indexed.',
			],
			shot: {
				light: sitesPublishLight,
				dark: sitesPublishDark,
				alt: 'The editor’s Publish menu open: Publish now, a date and time to schedule the publish with a note that later edits do not go live with it, and Unpublish.',
				url: `${SITES_APP}/sites/www/pages/…/en`,
			},
		},
		{
			id: 'languages',
			nav: 'Languages',
			title: 'One page, several languages',
			lede: 'Switch language from the editor’s toolbar. Each language has its own slug, its own SEO fields and its own state.',
			points: [
				'The default language has no prefix (<code>/pricing</code>), and the others have one and a translated slug (<code>/fr/tarifs</code>).',
				'<code>hreflang</code> tags, a sitemap per language and a language switcher block, each leaving out a language the page is not live in.',
				'Translate from another language: a draft written in the background with visible progress, from only the text a block declares. It asks before it replaces anyone’s edits, keeps to the kit’s agent budgets, and can be stopped.',
				'Menus and elements follow the language. An element with no version in one falls back to the default language, with a warning rather than a block on publishing.',
			],
			shot: {
				light: sitesLanguageLight,
				dark: sitesLanguageDark,
				alt: 'The French version of the About page in the editor: the language switch shows en and fr, the page tree shows the translated slug /a-propos, the menu reads Accueil and À propos, and a Translate from en button sits in the toolbar.',
				url: `${SITES_APP}/sites/www/pages/…/fr`,
			},
		},
		{
			id: 'blocks',
			nav: 'Blocks',
			title: 'Blocks and themes your developers own',
			lede: 'Editors own the content. The blocks, the theme, the languages and the hosts are code, in a directory that belongs to your app.',
			points: [
				'<code>defineSite</code> for each site and <code>defineBlock</code> for each block, in <code>app/</code>, which a plugin upgrade never touches.',
				'Starter blocks to begin from: hero, rich text, image, columns, call to action, form, language switcher and menu. A theme is a DaisyUI theme with self-hosted fonts.',
				'Block changes are versioned: rename a field with a version bump and a <code>migrate</code> step that runs on read. Published versions are never rewritten.',
				'Blocks can show your app’s own data, such as a customer’s open orders: a developer writes the block, and editors place it.',
				'Reusable elements kept in step on every page that uses them, a header, a footer and a menu down either side per site or per page, menus built from pages, a 301 when a slug changes, and SEO fields per language.',
			],
			shot: {
				light: sitesElementsLight,
				dark: sitesElementsDark,
				alt: 'A site’s Elements tab: the reusable Site header and Site footer regions, each with English and French badges and the number of pages using it.',
				url: `${SITES_APP}/sites/www?tab=elements`,
			},
		},
		{
			id: 'public',
			nav: 'Public sites',
			title: 'Fast, locked-down public pages',
			lede: 'Each host you map serves its site from the root, from the same Worker as your app, with no <code>/api</code> or <code>/auth</code> on it.',
			points: [
				'Rendered once on the server, then served from the edge cache. A cached page makes no database query. Once visitors sign in, a page that depends on who they are is made for them each time and never stored.',
				'A strict CSP per site: by default a page loads no script. Site CSS is a separate build, and the public CSP refuses the admin bundle.',
				'Images stored in R2 and served through Cloudflare Images, as AVIF or WebP at fixed widths.',
				'<code>robots.txt</code>, a sitemap, an HTML 404 and redirects on every host.',
				'Text for AI tools: <code>/llms.txt</code>, <code>/llms-full.txt</code> and a Markdown twin of every published page at <code>&lt;path&gt;.md</code>, built from the page’s own blocks. On by default, with a switch per site.',
			],
			shot: {
				light: sitesPublicLight,
				dark: sitesPublicLight,
				alt: 'A published home page for Pellorin, a fictional maker of harbour buoys: a header with Home, About and Pricing and an English and French switch, a dark hero with a See pricing button, and a section with an illustration.',
				url: 'www.pellorin.example',
			},
		},
		{
			id: 'forms',
			nav: 'Forms',
			title: 'Forms that start work',
			lede: 'Drop a Form block on any page. Each submission lands in the app beside the site, and can start an agent that reads it and drafts the reply.',
			points: [
				'Every saved submission announces the kit event <code>sites.form.submitted</code>. Your app’s own code, another plugin, or an agent with <code>triggers</code> can act on each one.',
				'The Form block’s <strong>On submit, start</strong> setting lets an editor pick an agent with no code, from the agents that opt in. Only the agent in the published block starts: nothing a visitor sends can choose it, and a choice saved only in a draft does not count.',
				'Runs go through the kit’s agent workflow, inside its run caps and daily budgets. The plugin ships one agent, Draft a reply, which summarises a submission and drafts a reply. It sends nothing.',
				'The site’s Forms tab lists submissions per form for people who can publish, with each one’s workflow status and a link to its run, or why nothing started. Submissions are deleted after 90 days.',
				'With JavaScript, a small script under 5 KB sends the form in place and shows field errors next to the fields. Without it, the form posts normally and lands on a page in the site’s own layout. Both announce the event, and if announcing fails, the visitor still sees success and the event is sent again later.',
				'Turnstile on every form, failing closed, and a limit of 10 submissions a minute. The success message and the page to go to next come from the published block, never from what was submitted.',
			],
			shot: {
				light: sitesFormsLight,
				dark: sitesFormsDark,
				alt: 'The Forms tab with a submission to the contact form open: the visitor’s name, email and question about a nonprofit discount, then a Workflow row reading Succeeded with a View run link, the agent’s summary of the question and a reply draft.',
				url: `${SITES_APP}/sites/www/forms`,
			},
		},
		{
			id: 'ai',
			nav: 'AI',
			title: 'A first draft from a description',
			lede: 'Build with AI, in the New page dialog, reads the knowledge base and the site’s published pages, plans the sections, and writes each one from the site’s own blocks and images.',
			points: [
				'It always creates a new draft, with a note of the sources it used. It never publishes and never edits an existing page.',
				'Every section goes through the same validation as a save, and the model’s output is treated as untrusted throughout.',
				'It runs on the kit’s agent workflow, on Workers AI by default, with no key. That model gives a rough first draft: sensible layouts, invented facts, and the odd build that needs a retry. Configure a stronger model before writing copy customers will read, and check every page.',
				'Turn knowledge on for a site, and its published pages, in every language, join the knowledge base, so chat and agents answer from the site with each page’s live URL.',
			],
			shot: {
				light: sitesBuildLight,
				dark: sitesBuildDark,
				alt: 'The Build a page with AI dialog: a description of the page, a parent page and language, and optional sources ticked from the knowledge base and the site’s published pages. It notes that it never publishes and never changes an existing page.',
				url: `${SITES_APP}/sites/www?tab=pages`,
			},
		},
		{
			id: 'assistant',
			nav: 'Assistant',
			title: 'Ask for it in chat',
			lede: 'What you do on the Sites screens you can also ask the app’s assistant for, or Claude and ChatGPT over MCP. It has the rights of the person asking and no more.',
			points: [
				'Find and read pages, edit blocks, write a draft, change menus and settings, build forms, read what visitors sent.',
				'In the app’s chat, whatever visitors would see at once (publishing, removing, changing who may see a page) shows a card first and waits for you to approve it.',
				'Over MCP there’s no card from us: the AI app you connected decides whether to ask you. An admin chooses which of the tools it gets, in Settings.',
				'A few things stay with a person: opening a visitor’s uploaded file, downloading the answers to a form, and copying a preview link.',
			],
		},
		{
			id: 'skills',
			nav: 'Skills & CLI',
			title: 'Bring an existing site across from Claude Code',
			lede: 'Eight agent skills install with the plugin. They can set a site up, copy a design, move an existing site across, write a page, and build forms and collections.',
			points: [
				'<code>sites-copy-design</code> copies the look of a site you own into blocks, a theme and library elements, then compares screenshots side by side and iterates.',
				'<code>sites-migrate</code> moves a site’s pages, images, redirects and menus in as drafts, crawling politely, and writes a migration report. A re-run picks up where it stopped.',
				'<code>sites-new-page</code> writes one page from a prompt in the terminal, as a draft, and revises it from your feedback.',
				'<code>sites-setup</code> chooses the organisation that owns the sites, maps the hosts and lists what only a person can do.',
				'Copying and migrating stop unless you own the source site or have the rights to reuse it.',
				'<code>rocketflare sites export</code> and <code>import</code> move a whole site as drafts, and <code>audit</code> lists the blocks in use, exiting 1 on an unknown one so CI can run it before a block is deleted.',
			],
		},
	],
	addYourself: [
		'<strong>Sites your customers create.</strong> Your own team sets up each site and its address in code. Customers can’t create one or bring their own domain.',
		'<strong>New versions of an image everywhere.</strong> Uploading a new version doesn’t update the pages that use the old one.',
		'<strong>A choice of agents for each form.</strong> The On submit, start picker lists every agent that opts in, with no filter per form.',
	],
	goodToKnow: [
		'Limiting a page doesn’t limit its images and files: anyone who has the address of one can open it.',
		'A publish anywhere makes every page and image variant on every site render again.',
		'Plain-text fields on the canvas are editable on hover or focus, so touch and keyboard users edit them in the side panel.',
		'The run a form starts has no requester, so only owners and admins can open its run page. Other publishers see its status in the Forms tab.',
	],
	afterInstall:
		'Run <code>/sites-setup</code> to choose the organisation that owns the sites and map the hosts, and have a person run <code>/rf-provision</code> for its R2 bucket, KV namespace and Images binding.',
}

/** A phone capture. The phone app has one theme, so both sides hold the same capture. */
const onPhone = (image: ImageMetadata, alt: string): ShowcaseShot => ({ light: image, dark: image, alt, url: '' })

const phoneHome = onPhone(mobileHome, 'The Home tab of Acme Field, a fictional app: Good evening, Priya, the Ask anything box with three suggested questions, and the Home, Chat, Inbox and More tabs along the bottom.')
const phoneChats = onPhone(mobileChats, 'The Chat tab: three conversations, about papers for EU shipments, fleet servicing and the carrier onboarding checklist, with a New chat button.')
const phoneMore = onPhone(mobileMore, 'The More tab: links to Documents, Search, Activity, Agents, Settings and Profile, a Lock the app switch, the account that is signed in, and Sign out.')

const mobile: PluginShowcase = {
	headline: 'Your Rocketflare app on a phone, under your own name.',
	hero: { phones: [phoneChats, phoneHome, phoneMore] },
	highlights: ['Android and iPhone', 'Your name, icon and store account', 'Answer agents from the phone', 'Fingerprint or face lock'],
	overview: {
		title: 'For people who work away from a desk',
		lede: 'Your web app already works in a phone’s browser. Some people want an app they can open from the home screen, lock with a fingerprint and read without a signal. This gives them one, with the same accounts, permissions and records.',
		uses: [
			{ icon: 'shield', title: 'Somebody who approves things', text: 'An agent has drafted a renewal email and waits for a yes. The account manager reads it between meetings and sends it, or turns it down.' },
			{ icon: 'message', title: 'Somebody on the road', text: 'A driver asks when the truck is next due a service. The answer is still there to read in a depot with no signal.' },
			{ icon: 'phone', title: 'A client who asks for an app', text: 'You build one under the client’s name, icon and colours, and send it to the store from the client’s account or yours.' },
		],
	},
	features: [
		{
			id: 'screens',
			nav: 'Screens',
			title: 'Every page works on day one, and any page can go native',
			lede: 'The app opens with your web app’s pages, loaded from your server. Change a page and the phone shows it, with no new version to install. We include three native screens to get you started: the inbox, approvals and chat.',
			points: [
				'<strong>You choose what’s native.</strong> Write a screen in React Native and name the web page it replaces. Links to that page then open your screen.',
				'A link to a chat or to the inbox opens the phone’s own screen. A link to another website opens in the browser.',
				'<strong>App links open a page in the app.</strong> <code>acme://documents</code> works for any page, and you can add short ones, such as <code>acme:t/7</code> for ticket 7.',
				'Your web app’s header and menu are hidden. You choose the pages the More tab lists instead.',
				'A page of yours can open the phone’s share sheet, and still works in an ordinary browser.',
			],
			phones: [
				{ shot: phoneHome, caption: 'Home, a page of the web app' },
				{ shot: phoneChats, caption: 'Chat, one of the native screens' },
			],
		},
		{
			id: 'approvals',
			nav: 'Approvals',
			title: 'Answer an agent without opening a laptop',
			lede: 'When an agent needs a decision, its request is in the inbox. Open it to see what the agent wants to do and with what details, then approve or reject it.',
			points: [
				'Some requests ask you to pick an option or fill in a short form. You can do that here too, and add a note.',
				'To change what the agent wrote before you approve it, the app opens the web page for that request.',
				'There are no push notifications yet. A number on the Inbox tab shows what’s unread once you open the app.',
			],
			phones: [
				{ shot: onPhone(mobileInbox, 'The Inbox tab: two requests from an agent, the newer one unread, with a Mark all read button and a 1 on the tab.'), caption: 'The inbox' },
				{ shot: onPhone(mobileRequest, 'One request: an agent asks whether to add a summary to the knowledge base. There is a box for a note, a link to the whole run, and two buttons, Cancel the run and Index it.'), caption: 'An agent’s request' },
			],
		},
		{
			id: 'offline',
			nav: 'Offline',
			title: 'Read the inbox and your chats without a signal',
			lede: 'The app opens and shows what it saved last, with the time it saved it.',
			points: [
				'It keeps the latest page of the inbox, the latest page of your chat list, and the chats you’ve opened.',
				'You can write a message and it’s kept. You send it yourself once you’re connected.',
				'Nothing can be sent, approved or marked as read until then.',
				'What an agent asked for isn’t saved, and your web app’s pages need a connection.',
			],
			phones: [
				{ shot: onPhone(mobileChatsOffline, 'The Chat tab offline. A note says when the list was saved, and that you can read the chats you opened before and write a message to send later.'), caption: 'The chats saved on the phone' },
				{ shot: onPhone(mobileChatOffline, 'A saved conversation about papers for EU shipments, offline. A note says what you write is kept, and the send button is turned off.'), caption: 'One of them, with no signal' },
			],
		},
		{
			id: 'sign-in',
			nav: 'Sign-in',
			title: 'Sign in the way your app already does',
			lede: 'The phone’s browser opens your app’s own sign-in page, with whatever you’ve set up there: an emailed link, Google, Microsoft or a company login. Then it brings you back to the app.',
			points: [
				'You sign in once, for the phone’s own screens and for your web pages.',
				'<strong>Only your app gets the sign-in.</strong> Before a release you can have sign-in return to a web address on your own domain, which the phone hands to your app and no other. One command writes the files it needs. Tested on Android, not yet on an iPhone.',
				'A page in between names the account and offers a different one, which helps on a shared phone.',
				'Where an organisation requires its company login, the phone app requires it too.',
			],
		},
		{
			id: 'security',
			nav: 'Security',
			title: 'A lock, and nothing left behind when you sign out',
			lede: 'A phone gets lost or lent, so the app keeps little on it and clears it at the right moments.',
			points: [
				'Each person can turn on a lock in the More tab. It asks for a fingerprint, face or PIN when the app starts, and again after a minute away.',
				'While the lock is on, screenshots come out blank.',
				'The saved inbox, chats and drafts are encrypted, with the key in the phone’s secure store. They last seven days unless you set another number.',
				'Signing out deletes them. So does the end of a session, or a different person signing in.',
			],
			phone: phoneMore,
		},
		{
			id: 'yours',
			nav: 'Your app',
			title: 'The app’s code is yours',
			lede: 'Installing the plugin adds a folder, <code>apps/mobile/</code>, to your project. It holds the phone app’s settings, icons, tabs and screens. Your developers edit it like the rest of your code. It’s built with Expo and React Native.',
			points: [],
			cards: [
				{ title: 'Your look', text: 'Set the name, the icon and the colours its screens use.' },
				{ title: 'Your screens', text: 'Make any page native, add tabs, or change the native screens that come with it.' },
				{ title: 'Your store account', text: 'You submit the app, under your account or your client’s, signed with a key only you hold.' },
				{ title: 'Built on your computer', text: 'There’s no build service to pay for.' },
				{ title: 'Checked before a build', text: '<code>mobile doctor</code> looks at the versions, Android tools, ids, sign-in link, icons and signing key, and says how to fix what’s wrong.' },
				{ title: 'Old versions', text: 'The app can suggest an update. When a version is too old for your server, it shows only a message asking for the update.' },
			],
		},
		{
			id: 'preview',
			nav: 'Preview',
			title: 'See it on a phone before you build it',
			lede: 'Rocketflare Preview is a separate app for developers, for Android phones. It opens a project that’s running on your computer, with that project’s name, colours and pages.',
			points: [
				'Run one command in the project and scan the QR code it prints, or type the code. A code works once, for 60 seconds.',
				'It isn’t in the Play Store. Partners ask us for it, and we send it to install on an Android phone.',
				'It opens development servers only, never a live app.',
				'It holds one project’s data at a time. Opening another deletes what the last one left.',
				'Connect the phone to your computer with a USB cable.',
				'Native screens and tabs you’ve added yourself aren’t in Preview. For those you build the app.',
			],
			phones: [
				{ shot: onPhone(mobilePreviewStart, 'Rocketflare Preview: the command to run in the project, buttons to scan or type the code, and one project opened before.'), caption: 'Scan or type the code' },
				{ shot: onPhone(mobilePreviewOpen, 'Acme Field open in Preview. A dark bar along the top shows the address it came from, with a Close button, above the app’s Home tab.'), caption: 'A project open in Preview' },
			],
		},
	],
	tried: { nav: 'Phones', title: 'Which phones', column: 'Phone' },
	providers: [
		{ name: 'Android', status: 'Works now. Used on Android 16 and 17' },
		{ name: 'iPhone', status: 'Works now. Tested in Apple’s iPhone simulator on iOS 27, not yet on an iPhone' },
	],
	addYourself: [
		'<strong>More native screens.</strong> The inbox, approvals and chat are there to start you off. Any other page can become native when you want it to.',
		'<strong>Push notifications.</strong> Until then, people see what’s new when they open the app.',
		'<strong>Work without a signal.</strong> Only the inbox and chats are saved, and they’re for reading. Nothing is sent until the phone is connected.',
		'<strong>Sharing into the app.</strong> You can’t send it a file or a link from another app.',
		'<strong>A dark theme.</strong> The app has one light theme, in the colours you set.',
	],
	goodToKnow: [
		'Preview is for Android phones only. For an iPhone, build the app and open it in the simulator.',
		'Removing somebody’s access while their phone is offline doesn’t delete what’s saved on it. That goes when the phone next reaches your server, and can’t be read after the seven days.',
	],
	afterInstall:
		'A developer sets the name, ids, address and colours in <code>apps/mobile/</code>, then runs <code>pnpm cli mobile doctor</code>. An Android build needs JDK 17 and the Android SDK. An iPhone build needs a Mac with Xcode, and an Apple developer account to put it in the App Store.',
}

const desktop: PluginShowcase = {
	headline: 'Your Rocketflare app on the desktop, under your own name.',
	hero: {
		light: desktopHomeLight,
		dark: desktopHomeDark,
		alt: 'Acme Desktop, a Mac window with no browser around it. The title bar is the colour of the menu on the left. Home greets Olivia, with a box to ask anything, a chart of agent runs and a list of documents.',
	},
	highlights: ['Mac, Windows and Linux', 'Your name, icon and certificate', 'Runs in the tray', 'Updates itself'],
	overview: {
		title: 'For people who have your app open all day',
		lede: 'In a browser, your app is one tab among thirty. This gives it a window, an icon and a place in the tray, with the same accounts, permissions and records.',
		uses: [
			{ icon: 'inbox', title: 'Somebody who answers requests', text: 'An agent needs a yes before it carries on. The planner’s computer tells them, and a click opens the request.' },
			{ icon: 'window', title: 'Somebody who works in it all day', text: 'A dispatcher keeps the app beside the phone system, in a window that doesn’t get lost among tabs.' },
			{ icon: 'building', title: 'A client who asks for an app', text: 'You build one under the client’s name, icon and colours, signed as the client or as you.' },
		],
	},
	features: [
		{
			id: 'window',
			nav: 'Window',
			title: 'Your whole web app, with nothing to rebuild',
			lede: 'The window shows the web app from your server: every page, plugin and agent you have. Change a page and the desktop app has it, with no new version to install.',
			points: [
				'On a Mac, the title bar takes the colour of your app’s menu, in the light and the dark theme.',
				'A link to another website opens in the browser. A page that asks for a window of its own gets one.',
				'Downloads go to the Downloads folder.',
				'With no connection it says so, and carries on once your server answers.',
			],
			shot: {
				light: desktopRunLight,
				dark: desktopRunDark,
				alt: 'An agent’s finished run in the desktop window: the question about EU shipment papers, a timeline of its steps, and the answer listing five documents and who signs each.',
			},
		},
		{
			id: 'notifications',
			nav: 'Notifications',
			title: 'Hear about it with the window closed',
			lede: 'What your app already puts under its bell, the computer shows as well: a request from an agent, an invitation accepted, a run that failed.',
			points: [
				'Closing the window leaves the app in the tray, so notifications go on arriving. After Quit, none do.',
				'Each shows once, and only while the window isn’t in front. A click opens its page.',
				'The icon carries the number of unread ones on a Mac and on some Linux desktops, and a dot on Windows.',
				'macOS refused them to our test builds, which have no Apple certificate. We haven’t tried a build with one yet.',
			],
			shot: {
				light: desktopChatLight,
				dark: desktopChatDark,
				alt: 'A conversation about late deliveries in the desktop window. The bell at the top shows three unread notifications.',
			},
		},
		{
			id: 'sign-in',
			nav: 'Sign-in',
			title: 'Sign in the way your app already does',
			lede: 'The computer’s browser opens your app’s own sign-in page, with whatever you’ve set up there: an emailed link, Google, Microsoft or a company login. Then it brings you back to the app.',
			points: [
				'The browser hands over a code that works once and only for the app that asked for it.',
				'A page in between names the account and offers a different one.',
				'Where an organisation requires its company login, the desktop app requires it too.',
				'Your pages can ask the app for a few things, such as opening a link or setting the number on its icon. They can’t reach the computer’s files.',
			],
			shot: {
				light: desktopSignInLight,
				dark: desktopSignInLight,
				alt: 'The first screen of Acme Desktop: Sign in to Acme Desktop, a line saying the browser opens for this, and one button, Sign in with your browser.',
			},
		},
		{
			id: 'yours',
			nav: 'Your app',
			title: 'The app’s code is yours',
			lede: 'Installing the plugin adds a folder, <code>apps/desktop/</code>, to your project. It holds the desktop app’s settings, icons and first screens. It’s built with Tauri 2, which uses the web view the computer already has, so our test installers for Windows and Debian were 4 and 7 MB.',
			points: [],
			cards: [
				{ title: 'Your look', text: 'Set the name, the icon and the colours of the screens it brings itself.' },
				{ title: 'Your links', text: 'Choose the link your app opens with, such as <code>acme://</code>, and short forms for the pages people share.' },
				{ title: 'Your certificates', text: 'You sign it, as your company or your client’s. The keys never leave you.' },
				{ title: 'Your own additions', text: 'A developer who knows Rust can add to the app itself.' },
				{ title: 'Checked before a build', text: '<code>desktop doctor</code> looks at the tools, ids, icons, signing and update key, and says how to fix what’s wrong.' },
				{ title: 'Old versions', text: 'When a version is too old for your server, it shows only a message asking for the update.' },
			],
		},
		{
			id: 'release',
			nav: 'Release',
			title: 'Signed, released and updated, one step at a time',
			lede: 'Getting a desktop app onto other people’s computers is the hard part: Apple and Microsoft each want to know who made it. The plugin brings an agent skill, <code>desktop-release</code>, that takes you through it.',
			points: [],
			cards: [
				{ title: 'Mac', text: 'Which Apple account and certificate you need, Apple’s own check of the app, and what to do when it says no.' },
				{ title: 'Windows', text: 'Microsoft’s signing service or a certificate, which one suits you, and why new apps still get a warning at first.' },
				{ title: 'Linux', text: 'Which packages to offer, how to sign them, and which system to build on.' },
				{ title: 'Updates', text: 'You upload a folder to your own web address. The app checks it once a day, and refuses an update that isn’t signed with your key.' },
				{ title: 'On GitHub', text: 'A workflow to start from, that builds for all three systems.' },
				{ title: 'Your part', text: 'You open the accounts, buy the certificates and type the passwords. The agent never asks for them.' },
			],
		},
	],
	tried: { nav: 'Computers', title: 'Which computers', column: 'System' },
	providers: [
		{ name: 'Mac', status: 'Works now, on Apple silicon with macOS 14 or later. Not yet tried with an Apple certificate, and no notification seen yet' },
		{ name: 'Linux', status: 'Installed and used in a test container, not yet on a real desktop' },
		{ name: 'Windows', status: 'The installer builds. Nobody has started the app yet' },
	],
	addYourself: [
		'<strong>Reading offline.</strong> Without a connection the app shows only a message.',
		'<strong>Notifications after Quit.</strong> They arrive while the app is running, in the tray or in front.',
		'<strong>The app stores.</strong> People download it from your website.',
		'<strong>A coloured title bar on Windows and Linux.</strong> There it keeps the system’s own.',
	],
	goodToKnow: [
		'Each system’s app is built on that system: a Mac for the Mac app, Windows for the Windows app.',
		'Keep the update key safe. Without it, the apps people have installed can’t take another update.',
		'Apple’s developer account and a Windows certificate both cost money each year. Neither comes with the plugin.',
	],
	afterInstall:
		'A developer sets the name, id, address and colours in <code>apps/desktop/</code>, then runs <code>pnpm cli desktop doctor</code>. A build needs Rust, and the build tools of the system it’s for.',
}

export const SHOWCASES: Record<string, PluginShowcase> = {
	sso: {
		headline: 'Give every customer sign-in through their own identity provider.',
		hero: ssoLogin,
		highlights: ['SAML 2.0, with no broker', 'DNS-verified domains', 'SCIM 2.0 for Okta and Entra', 'SSO required, per domain'],
		features: [
			{
				id: 'sign-in',
				nav: 'Sign-in',
				title: 'One box on the login page',
				lede: 'Someone types a work email. Its domain finds their organisation’s identity provider, and they are on their way.',
				points: [
					'A native SAML 2.0 service provider inside your Worker, with no broker in between.',
					'Sign-in starts from your app. IdP-initiated sign-in is there too, off by default.',
					'A failed sign-in never tells the visitor which check failed; the reason goes to your logs.',
				],
				shot: ssoLogin,
			},
			{
				id: 'connect',
				nav: 'Connect',
				title: 'A customer’s admin sets it up in Settings',
				lede: 'Each organisation connects its own identity provider from Settings → Single sign-on, without anyone on your team touching a config file.',
				points: [
					'The Entity ID, ACS URL and Metadata URL to give the provider, each with a copy button.',
					'Import the provider’s metadata as XML or from an https URL, and review it before saving.',
					'Up to three pinned signing certificates with their expiry shown, so a rotation has no gap.',
					'A Test sign-in link, so the connection is proved before anyone depends on it.',
				],
				shot: {
					light: ssoConnectionLight,
					dark: ssoConnectionDark,
					alt: 'Settings, Single sign-on: an active Okta SAML connection showing the Entity ID, ACS URL and Metadata URL, the metadata import, and a pinned signing certificate with its expiry.',
					url: `${APP}/settings?tab=sso`,
				},
			},
			{
				id: 'domains',
				nav: 'Domains & roles',
				title: 'Prove the domain, then map the groups',
				lede: 'An organisation proves it owns an email domain with a DNS record, and its directory groups decide what people can do.',
				points: [
					'A TXT record at <code>_rocketflare-sso.example.com</code>, checked over DNS-over-HTTPS.',
					'One domain belongs to one organisation, and SAML signs in only addresses on a verified domain.',
					'One group → role map for both SAML and SCIM. The highest role wins, and an owner stays an owner.',
				],
				shot: {
					light: ssoDomainsLight,
					dark: ssoDomainsDark,
					alt: 'The connection’s Verify your domains step with one verified domain, and its Roles step mapping a Logistics Admins group to the admin role.',
					url: `${APP}/settings?tab=sso`,
				},
			},
			{
				id: 'scim',
				nav: 'SCIM & enforce',
				title: 'Let the directory run the people, then require it',
				lede: 'With SCIM on, joiners, movers and leavers follow the directory. Requiring SSO closes every other way in for that domain.',
				points: [
					'SCIM 2.0 in both the Okta and the Entra dialect: users created and updated, groups pushed and mapped to roles.',
					'Deactivating someone removes their membership and ends their sessions at once.',
					'SSO required, per verified domain: magic link, Google, Microsoft, OIDC and dev login are refused for those addresses.',
					'Bootstrap admins stay exempt, so there is always a way back in.',
				],
				shot: {
					light: ssoScimLight,
					dark: ssoScimDark,
					alt: 'The connection’s Provision with SCIM step showing the base URL and a token, above the Enforce step with its Require single sign-on switch.',
					url: `${APP}/settings?tab=sso`,
				},
			},
			{
				id: 'security',
				nav: 'Security',
				title: 'Verification that assumes the response is hostile',
				lede: 'SAML is easy to get subtly wrong, so these checks run on every response before anyone is signed in.',
				points: [
					'The provider’s certificate is pinned when the connection is saved, and the one inside a response is never trusted.',
					'Signature wrapping is refused.',
					'Every sign-in request is single-use, and a replayed assertion is caught.',
					'The audience, the recipient and the time window are all checked.',
					'Each organisation’s connection, domains and tokens are kept separate, in both tenancy modes.',
				],
			},
		],
		providers: [
			{ name: 'Okta', status: 'Tried live, SAML and SCIM' },
			{ name: 'Mock SAML', status: 'Tried live' },
			{ name: 'Microsoft Entra ID', status: 'Setup guide' },
			{ name: 'Google Workspace', status: 'Setup guide' },
			{ name: 'ADFS', status: 'Setup guide' },
		],
		addYourself: [
			'OpenID Connect sign-in per organisation.',
			'Encrypted assertions and Single Logout.',
			'Automatic metadata refresh. Without it, import the metadata again when a provider rotates its certificate.',
			'SCIM <code>/Bulk</code>, and filters beyond <code>eq</code>.',
		],
	},
	sites,
	portal,
	mobile,
	desktop,
}

export const showcaseFor = (id: string): PluginShowcase | undefined => SHOWCASES[id]
