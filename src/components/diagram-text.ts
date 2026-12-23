/**
 * Text measuring for the inline-SVG diagrams, which lay themselves out at build time with no
 * browser to ask. An estimate of a label's width in Outfit at a given size and weight 600: wide
 * enough that a pill sized from it never clips its label, and close enough that it does not look
 * padded. Per character class, in ems.
 */
const NARROW = new Set([...'iljtfr.,:;\'’!|()[] '])
const WIDE = new Set([...'mwMW@'])

export function textWidth(text: string, size: number): number {
	let em = 0
	for (const ch of text) {
		if (NARROW.has(ch)) em += 0.32
		else if (WIDE.has(ch)) em += 0.86
		else if (ch >= 'A' && ch <= 'Z') em += 0.66
		else if (ch >= '0' && ch <= '9') em += 0.58
		else em += 0.56
	}
	return Math.ceil(em * size)
}

/** Wraps `text` into lines no wider than `max` at `size`. */
export function wrapText(text: string, size: number, max: number): string[] {
	const lines: string[] = []
	let line = ''
	for (const word of text.split(' ')) {
		const next = line ? `${line} ${word}` : word
		if (line && textWidth(next, size) > max) {
			lines.push(line)
			line = word
		} else line = next
	}
	if (line) lines.push(line)
	return lines
}

/**
 * The arrowhead's size, in the diagram's own units (`markerUnits="userSpaceOnUse"`). The default,
 * `strokeWidth`, multiplies it by the line's width, which made a 2.5-unit line's head 20 units.
 */
export const ARROW = 10
