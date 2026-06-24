# Changelog

All notable changes to WTR Lab Uncensor are tracked here.

## Current Package Context

- Package: `wtr-lab-uncensor`
- Version: `1.2.3`
- Description: Replaces censored words with their uncensored counterparts on wtr-lab.com chapter pages for a better reading experience, without breaking site functionality.

## 1.2.3 - Current package version

- Updated the MutationObserver to detect the current WTR-Lab DOM structure during SPA navigation, matching `.chapter-tracker`, `.chapter-container`, `.wtr-line`, and `[data-line]` element injections in addition to `.chapter-body`.
- Keeps the existing `.chapter-body` text-node traversal target, which remains valid in the current site layout.
- Rebuilt standard and Greasy Fork install artifacts under `dist/`.

## 1.2.2

- Migrated the standalone userscript into the shared WTR Lab userscript TypeScript/Webpack scaffold.
- Preserved the full censored-word replacement list and DOM traversal behavior from the original script.
- Added dual standard and Greasy Fork build artifacts under `dist/`.
- Added this changelog so the repository matches the shared WTR Lab userscript scaffold.
