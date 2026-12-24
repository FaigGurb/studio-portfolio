# EN / AZ content parity — 2026-12-10

Method: built site (`dist/`) and project YAML checked by script.

| Check | Result |
| --- | --- |
| Projects published EN `/work/*` | 24 |
| Projects published AZ `/az/work/*` | 24 — identical slugs (`diff` empty) |
| Project YAML fields with `en:` but no `az:` | 0 of 24 files |
| Language switcher | links to the same route in the other language (`Header.astro`, `available` list) |
| Brand name in titles | `… · VR Zone Interactive` on both languages, 404 included |
| "Coming soon" labels | none rendered: email, WhatsApp, LinkedIn, GitHub all have values in `site.ts` |
| Brief builder note | EN + AZ say the site sends nothing; the message opens in the visitor's own email/WhatsApp |

Earlier mismatch (AZ Work page had more projects than EN) was fixed in the previous cycle by moving every project into one YAML with both languages; this cycle re-verified it.

Education details (MBA, B.Sc.) removed from About on the owner's request (2026-12-10); may be added back later.
