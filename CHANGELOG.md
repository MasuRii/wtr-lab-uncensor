# Changelog

All notable changes to WTR Lab Uncensor are tracked here.

## Current Package Context

- Package: `wtr-lab-uncensor`
- Version: `1.3.2`
- Description: Replaces censored words with their uncensored counterparts on wtr-lab.com chapter pages for a better reading experience, without breaking site functionality.

## 1.3.2

- **Critical fix:** the `BOUNDARY_CHARS` regex was broken — unescaped `[]` inside the character class caused it to match **nothing**, so word-boundary validation was completely non-functional. Punctuation characters (`.`, `,`, `!`, `?`, quotes, etc.) were not treated as word boundaries, causing tokens to run across punctuation and trigger false-positive fallback matches on ordinary words like `will,`, `'s?`, `"No,`, and `bit,"`.
- **Critical fix:** the fallback decoder's wildcard check treated *all* non-alphanumeric characters as mask placeholders, including punctuation. This meant `will,` (5 chars) matched `willy` (5 chars) because the comma was skipped as a wildcard. Fixed by restricting wildcards to actual censoring mask characters (`*`, `#`, `@`, `$`, `_`, `^`, `~`) only.
- Added a `hasMask` guard in `decodeSingleCandidate`: tokens with no mask characters are rejected immediately, preventing any decoding of non-censored words.
- 43-test regression suite covers all 5 false-positive scenarios from the live log, plus all original and fallback tests.
- Rebuilt standard and Greasy Fork install artifacts under `dist/`.

## 1.3.1

- Enriched debug logging with structured per-chapter output: replacements are now grouped in a collapsible console group with before → after diffs, source attribution (exact dictionary match vs fallback decoder), and a summary showing exact/fallback/total counts.
- Replaced the old single-line `"script applied to chapter."` + full-DOM-element dump with a concise chapter-scoped log that includes the `data-chapter-id`.
- Added categorized logger methods (`logGroup`, `logReplacement`, `logSummary`) with color-coded console output for quick visual scanning.
- Rebuilt standard and Greasy Fork install artifacts under `dist/`.

## 1.3.0

- Replaced the giant alternation regex with an **Aho-Corasick automaton** for O(n+m) multi-pattern matching — scales linearly with text length regardless of pattern count.
- Added **case-insensitive matching with case reconstruction** — all dictionary entries are now lowercase; the engine preserves ALL-CAPS, Title-Case, and lowercase from the original censored token at replacement time.
- Added **word-boundary validation with punctuation preservation** — surrounding punctuation and whitespace are no longer consumed by replacements, eliminating false positives inside larger words.
- Added a **conservative single-candidate fallback decoder** — tokens not in the dictionary are automatically decoded when exactly one profanity word matches on length + preserved letter positions. Ambiguous tokens are left unchanged, guaranteeing ~0% false positives.
- Expanded the fallback profanity word list to **150 canonical words** (from 62), sourced from Google-profanity-words, rominf/profanity-filter, the Surge AI profanity dataset, and Wiktionary censored spellings. Curated for the web-novel translation context.
- Canonicalized the censored-word dictionary from **221 to 174 entries** by collapsing case variants and stripping embedded punctuation, with zero accuracy loss.
- Fixed 5 audited data bugs: `b*****d` → `bastard` (was `bastardd`), `p*nis` → `penis` (was `penes`), `*Ck` → `fuck` (was `FUCk`), `*Tch` → `bitch` (was `BiTch`), `B*Tch` → `bitch` (was `BiTch`).
- Rebuilt standard and Greasy Fork install artifacts under `dist/`.

## 1.2.3

- Updated the MutationObserver to detect the current WTR-Lab DOM structure during SPA navigation, matching `.chapter-tracker`, `.chapter-container`, `.wtr-line`, and `[data-line]` element injections in addition to `.chapter-body`.
- Keeps the existing `.chapter-body` text-node traversal target, which remains valid in the current site layout.
- Rebuilt standard and Greasy Fork install artifacts under `dist/`.

## 1.2.2

- Migrated the standalone userscript into the shared WTR Lab userscript TypeScript/Webpack scaffold.
- Preserved the full censored-word replacement list and DOM traversal behavior from the original script.
- Added dual standard and Greasy Fork build artifacts under `dist/`.
- Added this changelog so the repository matches the shared WTR Lab userscript scaffold.
