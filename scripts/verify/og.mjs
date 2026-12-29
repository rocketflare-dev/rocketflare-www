/**
 * Draw the social cards from /og/ (CLAUDE.md, "The OG image"): public/og-image.png for the
 * home page and public/cards/<slug>.jpg for every other page in dist/, listed in
 * src/data/cards.json. 1200×630, device scale 1, day theme, fonts loaded. Run `npm run build`
 * first (the text comes from the built pages) and again afterwards, then look at the cards.
 *
 *   node scripts/verify/og.mjs               every page
 *   node scripts/verify/og.mjs /houston/ …   only these
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { BASE, launch, open, sleep } from './lib.mjs'

const LIST = 'src/data/cards.json'
const only = process.argv.slice(2)
const pages = readdirSync('dist', { recursive: true })
	.filter((f) => f.endsWith('index.html') && f !== 'og/index.html')
	.map((f) => `/${f.slice(0, -'index.html'.length)}`)
	.sort()
const wanted = only.length ? only : pages
const unknown = wanted.filter((p) => !pages.includes(p))
if (unknown.length) throw new Error(`not in dist/: ${unknown.join(', ')}`)

/** Products with a name of their own, and pages whose h1 says more than their title. */
const USE_H1 = ['/houston/', '/echo/', '/launch/', '/license/']
const SECTIONS = { guide: 'Guide', plugins: 'Plugin', compare: 'Compare', security: 'Security', echo: 'Echo' }
const clip = { x: 0, y: 0, width: 1200, height: 630 }

/** What a card says, read from the served page's HTML. */
const read = (page, path, h1) => page.evaluate(async (path, h1) => {
	const doc = new DOMParser().parseFromString(await (await fetch(path)).text(), 'text/html')
	const meta = (n) => doc.querySelector(`meta[property="og:${n}"]`)?.content ?? ''
	const shot = doc.querySelector('main .shot picture.light')
	// The widest file the build made: the last candidate of the first source.
	const srcset = shot?.querySelector('source[srcset], img[srcset]')?.getAttribute('srcset')
	const logo = doc.querySelector('main .hero .brand img')
	return {
		title: h1 ? doc.querySelector('h1').textContent.trim().replace(/\s+/g, ' ') : meta('title'),
		description: meta('description'),
		shot: srcset ? srcset.split(',').pop().trim().split(' ')[0] : (shot?.querySelector('img')?.getAttribute('src') ?? null),
		logo: logo?.getAttribute('src') ?? null,
		name: logo ? doc.querySelector('main .hero .brand').textContent.trim() : null,
	}
}, path, h1)

const fill = (page, card) => page.evaluate(async (c) => {
	const $ = (s) => document.querySelector(s)
	$('.og > .copy').style.display = 'none'
	$('.sun').style.display = c.shot ? 'none' : ''
	$('.page').hidden = false
	$('.page').classList.toggle('with-shot', !!c.shot)
	if (c.logo) $('.page .mark').innerHTML = `<img src="${c.logo}" alt="">`
	$('.page .name').textContent = c.name ?? 'Rocketflare'
	$('.page .kicker').textContent = c.kicker ?? ''
	const [, first, rest] = c.title.match(/^([^:]+:)\s+(.+)$/) ?? [null, c.title, '']
	$('.headline').textContent = first
	if (rest) {
		const span = document.createElement('span')
		span.className = 'grad'
		span.textContent = rest
		for (const a of $('h1 .grad').attributes) if (a.name.startsWith('data-astro')) span.setAttribute(a.name, '')
		$('.headline').append(' ', span)
	}
	$('.summary').textContent = c.description
	$('.address').textContent = c.address
	$('.page-shot').hidden = !c.shot
	if (c.shot) { $('.page-shot img').src = c.shot; await $('.page-shot img').decode() }
	// Whole sentences where they fit, else whole words; then a smaller headline.
	const copy = $('.page-copy')
	const over = () => copy.scrollHeight > copy.clientHeight || copy.scrollWidth > copy.clientWidth
	const limit = c.shot ? 130 : 190
	let text = c.description
	if (text.length > limit) {
		const sentence = text.slice(0, limit).match(/^.*[.?!](?=\s)/)?.[0]
		text = sentence && sentence.length > 45 ? sentence : `${text.slice(0, limit).replace(/[\s,;:]+\S*$/, '')}…`
	}
	$('.summary').textContent = text
	for (let size = c.shot ? 60 : 76; ; size -= 2) {
		$('.headline').style.fontSize = `${size}px`
		if (!over()) break
		if (size < 34) throw new Error(`does not fit: ${c.title}`)
	}
}, card)

const browser = await launch()
const list = only.length && existsSync(LIST) ? JSON.parse(readFileSync(LIST, 'utf8')) : {}
if (!only.length) rmSync('public/cards', { recursive: true, force: true })
mkdirSync('public/cards', { recursive: true })

async function draw(queue) {
	for (let path = queue.shift(); path; path = queue.shift()) {
		const page = await open(browser, '/og/', { width: 1200, height: 630, dsf: 1, theme: 'day' })
		await page.evaluate(() => document.fonts.ready)
		if (path === '/') {
			await sleep(300)
			await page.screenshot({ path: 'public/og-image.png', clip })
		} else {
			const card = await read(page, path, USE_H1.includes(path))
			const [section, sub] = path.split('/').filter(Boolean)
			card.kicker = sub && SECTIONS[section]
			card.title = card.title
				.replace(/: a Rocketflare plugin$/, '')
				.replace(/ — Rocketflare( security)?$/, '')
				.replace(/ \| Rocketflare$/, '')
			card.address = `rocketflare.dev${path.replace(/\/$/, '')}`
			await fill(page, card)
			await page.evaluate(() => document.fonts.ready)
			await sleep(200)
			const file = `/cards/${path.slice(1, -1).replaceAll('/', '-')}.jpg`
			const image = await page.screenshot({ type: 'jpeg', quality: 86, clip })
			writeFileSync(`public${file}`, image)
			list[path] = { file, v: createHash('sha256').update(image).digest('hex').slice(0, 8) }
		}
		await page.close()
	}
}
const queue = [...wanted]
await Promise.all(Array.from({ length: 6 }, () => draw(queue)))
await browser.close()
writeFileSync(LIST, `${JSON.stringify(Object.fromEntries(Object.entries(list).sort()), null, '\t')}\n`)
console.log(`drew ${wanted.length} cards from ${BASE}; now: npm run build`)
