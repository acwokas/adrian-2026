# Selected writing across the estate

The curated section on `/writing#selected-writing` reads
`src/data/cross-posts.json`. The static list is the production fallback; the
site neither fetches other publications at render time nor mirrors articles.
Cards and ItemList metadata keep the existing presentation and destinations.

## Selection, 4 December 2026

Five November pieces replace the dated AI in Asia, Europe and Arabia cards.
The two established PayLine and COEwatch selections retain their August
**publication** dates. A later edit is not a new article. The selected pieces
are a sampler rather than a complete chronological feed for every publication.

The five new cards were checked against each live publication’s visible
Adrian Watkins byline and actual dated article destination. The exact
publication time and byline match the publisher's published metadata.
For Europe’s 23 November piece, the public archive links from its legacy
`/essays/` alias to the canonical `/opinion/` URL. Asia's direct HTML also
confirmed the exact canonical and Person author metadata for both items.
Europe and Arabia were public and readable in web discovery but direct
automation denied access, so generated direct JSON-LD is not independently
asserted for those domains in this pass. Guest author, joint and newsroom
pieces are not eligible based on ownership or an author index card alone.

## Refresh without a live dependency

```sh
node scripts/check-cross-posts.mjs
node scripts/check-cross-posts.mjs --discover
```

Default command is local validation only. The optional command checks a
bounded set of links from the three publication author indexes, following up
to one same-site article redirect. It reports only article metadata with a
same-host canonical, one explicit Person author named Adrian Watkins,
matching author identity, a visible profile-linked byline and a real
publication date. It **never writes the JSON**, never prints full bodies and
does not run during build/deploy. The first four links per author page are
candidates, not an exhaustive inventory; some author indexes lag the
publisher’s own general archive. If blocked, keep the last verified static list
and check the publication's actual public archive/destination manually. PayLine
and COEwatch have separate structures and remain manually verified. Do not
weaken verification or treat crawler errors as private/unpublished content.

Before editing the list, read the piece for substantive fit; keep 5–8 picks
across the publications, with original title, original publication date,
author and canonical. Use short original descriptions without unverifiable
experience or factual promises. Keep the existing external-link handling
and do not duplicate whole pieces or create replacement canonicals.
