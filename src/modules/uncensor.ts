/**
 * DOM traversal and replacement engine for the WTR Lab Uncensor userscript.
 *
 * Walks text nodes inside chapter bodies and replaces censored tokens with
 * their uncensored counterparts while preserving element nodes, event
 * listeners, surrounding punctuation, and original letter casing.
 *
 * Engine design:
 *   1. **Aho-Corasick multi-pattern matching** — O(n + m) scan per text node
 *      regardless of pattern count, replacing the old giant alternation regex.
 *   2. **Case-insensitive matching + case reconstruction** — all dictionary
 *      entries are lowercase; `reconstructCase` restores ALL-CAPS / Title-Case /
 *      lowercase from the matched censored token.
 *   3. **Word-boundary + punctuation preservation** — matches are validated
 *      against word boundaries; surrounding punctuation/whitespace is never
 *      consumed by the replacement, so `"f***?"` becomes `"fuck?"`.
 *   4. **Conservative single-candidate fallback** — tokens not in the
 *      dictionary are decoded only when exactly one profanity word matches
 *      (length + preserved letters), guaranteeing ~0% false positives.
 */

import { CENSOR_DATA } from "./censorData";
import { AhoCorasick, type AcMatch } from "./ahoCorasick";
import { decodeSingleCandidate } from "./fallbackDecoder";
import { log, logGroup, logGroupEnd, logReplacement, logSummary } from "./logger";

/** Primary target: the element that holds the rendered chapter text. */
const CHAPTER_BODY_SELECTOR = ".chapter-body";
/**
 * Additional selectors whose injection signals new chapter content during SPA
 * navigation. The site may add a `.chapter-tracker`, `.chapter-container`, or
 * individual `.wtr-line` / `[data-line]` elements before the `.chapter-body`
 * is fully present, so observing all of them avoids missing content loads.
 */
const CONTENT_SELECTORS = [
    ".chapter-body",
    ".chapter-tracker",
    ".chapter-container",
    ".wtr-line",
    "[data-line]",
].join(", ");
const PROCESSED_MARKER = "data-uncensor-processed";

/**
 * Characters that count as word boundaries. A censored token is only a valid
 * match if it is preceded and followed by one of these (or string start/end).
 * This prevents replacing substrings inside larger words.
 */
const BOUNDARY_CHARS = /[\s.,;:!?"'()\x5b\x5d{}<>\u201c\u201d\u2018\u2019\u2014\u2013\u2026]/;

// Build a fast lookup map: lowercase censored token → lowercase uncensored word.
const replacementMap = CENSOR_DATA.reduce<Record<string, string>>((acc, item) => {
    acc[item.censored.toLowerCase()] = item.uncensored.toLowerCase();
    return acc;
}, {});

// Build the Aho-Corasick automaton from all censored patterns (case-insensitive).
const patterns = CENSOR_DATA.map((item) => item.censored.toLowerCase());
const automaton = new AhoCorasick(patterns, true);

/** Details about a single replacement performed on a text node. */
interface ReplacementDetail {
    /** The censored text as found in the DOM (original casing). */
    original: string;
    /** The uncensored text written back (case-reconstructed). */
    replaced: string;
    /** Whether this was an exact dictionary match or a fallback decode. */
    source: "exact" | "fallback";
}

/**
 * Determines whether the position immediately before `start` in `text` is a
 * valid word boundary (or the start of the string).
 */
function isLeftBoundary(text: string, start: number): boolean {
    if (start === 0) {
        return true;
    }

    return BOUNDARY_CHARS.test(text[start - 1]);
}

/**
 * Determines whether the position immediately after `end` in `text` is a valid
 * word boundary (or the end of the string).
 */
function isRightBoundary(text: string, end: number): boolean {
    if (end >= text.length) {
        return true;
    }

    return BOUNDARY_CHARS.test(text[end]);
}

/**
 * Reconstructs the case pattern of `original` onto `replacement`.
 *
 * - If `original` is all-uppercase → uppercase the replacement.
 * - If `original` starts with an uppercase letter and the rest is lowercase →
 *   Title-Case the replacement.
 * - Otherwise → keep the replacement as-is (lowercase).
 *
 * This preserves `F**K → FUCK`, `B*tch → Bitch`, `f**k → fuck`.
 */
function reconstructCase(original: string, replacement: string): string {
    // All-caps check.
    let allUpper = true;
    let hasLetter = false;

    for (const ch of original) {
        if (/[a-z]/.test(ch)) {
            allUpper = false;
            break;
        }
        if (/[A-Z]/.test(ch)) {
            hasLetter = true;
        }
    }

    if (allUpper && hasLetter) {
        return replacement.toUpperCase();
    }

    // Title-case: first letter is uppercase, remaining letters (if any) are not all-caps.
    const firstOriginal = original[0];

    if (firstOriginal && /[A-Z]/.test(firstOriginal)) {
        // Check if the rest is lowercase (ignoring wildcards).
        let restLower = true;

        for (let i = 1; i < original.length; i++) {
            if (/[A-Z]/.test(original[i])) {
                restLower = false;
                break;
            }
        }

        if (restLower) {
            return replacement.charAt(0).toUpperCase() + replacement.slice(1);
        }
    }

    return replacement;
}

/**
 * Characters used as censoring masks on WTR-Lab (asterisks, hyphens, hashes,
 * at-signs, dollar signs, and other common mask characters). Only these are
 * treated as wildcard placeholders — NOT punctuation like commas, periods,
 * quotes, etc.
 */
const MASK_CHARS = /[*#@$_^~]/;

/**
 * Checks whether a character is a censoring-mask wildcard character.
 * Only common masking characters (asterisk, hash, at, dollar, underscore,
 * caret, tilde) qualify — punctuation like commas, periods, and quotes do NOT,
 * which prevents false positives on tokens like "will," or '"No,'.
 */
function isWildcardChar(ch: string): boolean {
    return MASK_CHARS.test(ch);
}

/**
 * Determines whether a matched substring is fully bracketed by word boundaries
 * and is therefore a valid standalone token (not a substring of a larger word).
 */
function isValidMatch(text: string, start: number, end: number): boolean {
    return isLeftBoundary(text, start) && isRightBoundary(text, end);
}

/**
 * Replaces all censored words within a text string using Aho-Corasick matching,
 * case reconstruction, punctuation preservation, and the conservative
 * single-candidate fallback.
 *
 * Returns both the new text and an array of replacement details for logging.
 * If no replacements were made, returns the original text and an empty array.
 */
function replaceInText(text: string): { text: string; details: ReplacementDetail[] } {
    const lower = text.toLowerCase();
    const rawMatches = automaton.search(lower);

    // Filter to boundary-valid matches.
    const validMatches: AcMatch[] = [];

    for (const match of rawMatches) {
        if (isValidMatch(text, match.start, match.end)) {
            validMatches.push(match);
        }
    }

    // Also run the fallback decoder on potential censored tokens that the AC
    // automaton did not match. We scan for token-like substrings (sequences
    // containing at least one wildcard char and at least one letter) bounded by
    // word boundaries, and attempt single-candidate decoding only on those that
    // are NOT already covered by a valid AC match.
    const fallbackRanges = findFallbackTokens(lower, validMatches);

    // Merge AC matches and fallback matches, then apply right-to-left to avoid
    // index shifting.
    type Replacement = { start: number; end: number; text: string; detail: ReplacementDetail };
    const replacements: Replacement[] = [];

    for (const match of validMatches) {
        const lowerPattern = match.pattern.toLowerCase();
        const uncensored = replacementMap[lowerPattern];

        if (uncensored === undefined) {
            continue;
        }

        const original = text.slice(match.start, match.end);
        const cased = reconstructCase(original, uncensored);
        replacements.push({
            start: match.start,
            end: match.end,
            text: cased,
            detail: { original, replaced: cased, source: "exact" },
        });
    }

    for (const fb of fallbackRanges) {
        const original = text.slice(fb.start, fb.end);
        const decoded = decodeSingleCandidate(original);

        if (decoded !== null) {
            const cased = reconstructCase(original, decoded);
            replacements.push({
                start: fb.start,
                end: fb.end,
                text: cased,
                detail: { original, replaced: cased, source: "fallback" },
            });
        }
    }

    if (replacements.length === 0) {
        return { text, details: [] };
    }

    // Sort by start position descending so we can splice right-to-left.
    replacements.sort((a, b) => b.start - a.start);

    let result = text;
    const details: ReplacementDetail[] = [];

    for (const rep of replacements) {
        result = result.slice(0, rep.start) + rep.text + result.slice(rep.end);
        details.push(rep.detail);
    }

    // Reverse details so they appear in left-to-right reading order in logs.
    details.reverse();

    return { text: result, details };
}

/**
 * Finds candidate token ranges in `lower` that look like censored words (contain
 * at least one wildcard char and at least one letter) but are NOT already
 * covered by any AC match. These are passed to the conservative fallback decoder.
 *
 * A token is a maximal run of characters between word boundaries that contains
 * at least one letter and at least one non-letter non-digit character.
 */
function findFallbackTokens(
    lower: string,
    acMatches: AcMatch[],
): Array<{ start: number; end: number }> {
    // Build a set of covered index ranges from AC matches for fast overlap check.
    const covered: Array<[number, number]> = acMatches.map((m) => [m.start, m.end]);

    const isCovered = (start: number, end: number): boolean => {
        for (const [cs, ce] of covered) {
            if (start < ce && end > cs) {
                return true;
            }
        }
        return false;
    };

    const tokens: Array<{ start: number; end: number }> = [];
    let i = 0;

    while (i < lower.length) {
        // Skip boundary characters.
        if (BOUNDARY_CHARS.test(lower[i]) || lower[i] === " ") {
            i++;
            continue;
        }

        // Find the end of this token (next boundary or string end).
        const start = i;

        while (i < lower.length && !BOUNDARY_CHARS.test(lower[i]) && lower[i] !== " ") {
            i++;
        }

        const end = i;

        if (isCovered(start, end)) {
            continue;
        }

        // Check if this token looks censored: has at least one letter and one wildcard.
        const token = lower.slice(start, end);
        let hasLetter = false;
        let hasWildcard = false;

        for (const ch of token) {
            if (/[a-z]/.test(ch)) {
                hasLetter = true;
            } else if (isWildcardChar(ch)) {
                hasWildcard = true;
            }
        }

        if (hasLetter && hasWildcard) {
            tokens.push({ start, end });
        }
    }

    return tokens;
}

/**
 * Recursively traverses the DOM from a starting node, replacing text in text
 * nodes. Element nodes and their event listeners are preserved.
 *
 * Collects all replacement details for logging.
 */
function traverseAndReplace(node: Node, details: ReplacementDetail[]): void {
    if (node.nodeType === Node.TEXT_NODE) {
        const originalText = node.nodeValue ?? "";
        const { text: newText, details: nodeDetails } = replaceInText(originalText);

        if (newText !== originalText) {
            node.nodeValue = newText;
            details.push(...nodeDetails);
        }

        return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = (node as Element).tagName.toLowerCase();

        if (tagName === "script" || tagName === "style") {
            return;
        }

        for (const child of node.childNodes) {
            traverseAndReplace(child, details);
        }
    }
}

/**
 * Replaces censored words within a target element using safe DOM traversal.
 * Logs a structured summary of all replacements when logging is enabled.
 */
function applyUncensor(targetElement: Element): void {
    if (!targetElement || targetElement.hasAttribute(PROCESSED_MARKER)) {
        return;
    }

    const details: ReplacementDetail[] = [];

    traverseAndReplace(targetElement, details);
    targetElement.setAttribute(PROCESSED_MARKER, "true");

    // Structured logging: group header + individual diffs + summary.
    const chapterId = targetElement.getAttribute("data-chapter-id") ?? "unknown";
    const label = `Chapter ${chapterId}: ${details.length} replacement${details.length === 1 ? "" : "s"}`;

    if (details.length > 0) {
        logGroup(label);

        const exactCount = details.filter((d) => d.source === "exact").length;
        const fallbackCount = details.filter((d) => d.source === "fallback").length;

        for (const d of details) {
            logReplacement(d.original, d.replaced, d.source);
        }

        logSummary(exactCount, "  Exact dictionary matches");
        logSummary(fallbackCount, "  Fallback decoder matches");
        logSummary(details.length, "  Total replacements");
        logGroupEnd();
    } else {
        log(label);
    }
}

/**
 * Finds and processes all chapter bodies currently in the DOM.
 */
export function processAllVisibleChapters(): void {
    const chapterBodies = document.querySelectorAll(CHAPTER_BODY_SELECTOR);
    chapterBodies.forEach(applyUncensor);
}

/**
 * Registers a MutationObserver that reprocesses chapter bodies whenever the
 * site injects new content into the document.
 */
export function observeChapterMutations(): void {
    const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node as Element;

                        if (element.matches(CONTENT_SELECTORS) || element.querySelector(CONTENT_SELECTORS)) {
                            setTimeout(processAllVisibleChapters, 250);
                            return;
                        }
                    }
                }
            }
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });
}
