# WTR Lab Uncensor

[![Version](https://img.shields.io/badge/version-1.3.2-blue.svg?style=for-the-badge)](https://github.com/MasuRii/wtr-lab-uncensor)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://github.com/MasuRii/wtr-lab-uncensor/blob/main/LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178c6?logo=typescript&logoColor=white&style=for-the-badge)](https://www.typescriptlang.org/)
[![Built with Webpack](https://img.shields.io/badge/Built%20with-Webpack-8DD6F9?logo=webpack&logoColor=white&style=for-the-badge)](https://webpack.js.org/)
[![Greasy Fork](https://img.shields.io/badge/Install-Greasy%20Fork-green.svg?style=for-the-badge)](https://greasyfork.org/en/scripts/540979-wtr-lab-uncensor)
[![GitHub Issues](https://img.shields.io/github/issues/MasuRii/wtr-lab-uncensor?style=for-the-badge)](https://github.com/MasuRii/wtr-lab-uncensor/issues)
[![GitHub Stars](https://img.shields.io/github/stars/MasuRii/wtr-lab-uncensor?style=for-the-badge)](https://github.com/MasuRii/wtr-lab-uncensor/stargazers)

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Y8Y01PSSVR)

A lightweight userscript that replaces censored words with their uncensored counterparts on wtr-lab.com chapter pages. It restores the original text without breaking site functionality, navigation, or event listeners.

## Features

### Censorship Removal

- Automatic Replacement — detects censored tokens (e.g. f**k, sh*t, b*tch) in chapter text and restores the original words.
- Comprehensive Dictionary — ships with 174 canonical censored/uncensored pairs covering profanity, slurs, and common obfuscation patterns.
- Case-Insensitive Matching with Case Reconstruction — all entries are lowercase; the engine reconstructs ALL-CAPS, Title-Case, or lowercase from the original censored token at replacement time.
- Punctuation-Aware — word-boundary matching preserves surrounding punctuation, quotes, and whitespace; replacements never bleed into adjacent words.
- Aho-Corasick Engine — uses an O(n+m) multi-pattern automaton instead of a giant alternation regex for faster, scalable matching.
- Conservative Fallback Decoder — automatically decodes novel censored variants not in the dictionary when exactly one profanity word matches on length + preserved letter positions. Ambiguous tokens are left unchanged, guaranteeing ~0% false positives.
- Expanded Profanity Coverage — 150-word fallback list sourced from Google-profanity-words, rominf/profanity-filter, the Surge AI profanity dataset, and Wiktionary censored spellings.

### Safe DOM Processing

- Text-Node Traversal — walks only text nodes, leaving element nodes, attributes, and event listeners intact.
- Processed Marking — each chapter body is marked after processing to avoid duplicate work on re-renders.
- MutationObserver — watches for dynamically loaded chapter content (SPA navigation) and re-processes automatically.

### Debugging

- Toggle Logging — a userscript manager menu command enables console logging of processed chapter elements for troubleshooting.
- Settings Persistence — the logging preference is saved locally via GM_ APIs.

## Installation

1. Install a userscript manager such as Tampermonkey, Violentmonkey, ScriptCat, or Stay.
2. Install the script from Greasy Fork or download the latest .user.js from the dist/ directory on GitHub.
3. Navigate to any chapter page on wtr-lab.com.

## Usage

1. Navigate to any chapter page on wtr-lab.com (e.g., wtr-lab.com/en/novel/*/*/*).
2. Censored words are replaced automatically — no interaction required.
3. To enable debug logging, click the userscript manager extension icon and select Toggle Logging.

### Target Pages

- https://wtr-lab.com/en/novel/*/*/*

### Permissions and APIs

The script uses the following userscript manager APIs:

- GM_getValue / GM_setValue — Persist the logging toggle preference
- GM_registerMenuCommand — Add the Toggle Logging menu entry

All permissions are minimal and necessary for core functionality.

## Support

- GitHub Issues: https://github.com/MasuRii/wtr-lab-uncensor/issues
- GitHub Discussions: https://github.com/MasuRii/wtr-lab-uncensor/discussions
- Greasy Fork Feedback: https://greasyfork.org/en/scripts/540979-wtr-lab-uncensor/feedback

## License

MIT. See the LICENSE file on GitHub.
