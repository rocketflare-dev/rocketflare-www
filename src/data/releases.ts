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
]

/** Newest first — the order the changelog reads in. */
export const RELEASES_NEWEST_FIRST = [...RELEASES].reverse()

export const LATEST_RELEASE: Release | undefined = RELEASES_NEWEST_FIRST[0]
