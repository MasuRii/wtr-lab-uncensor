/**
 * DOM traversal and replacement engine for the WTR Lab Uncensor userscript.
 * Walks text nodes inside chapter bodies and replaces censored tokens with
 * their uncensored counterparts while preserving element nodes and listeners.
 */

import { CENSOR_DATA } from "./censorData";
import { log } from "./logger";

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

// Build a fast lookup map: { "c*nsored": "uncensored" }.
const replacementMap = CENSOR_DATA.reduce<Record<string, string>>((acc, item) => {
    acc[item.censored] = item.uncensored;
    return acc;
}, {});

// Escape regex metacharacters so censored tokens match literally.
function escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Sort by length descending so longer words are matched before substrings
// (e.g. "bullsh*t" wins over "sh*t").
const censoredWordsPattern = CENSOR_DATA
    .map((item) => escapeRegex(item.censored))
    .sort((a, b) => b.length - a.length)
    .join("|");

const uncensorRegex = new RegExp(censoredWordsPattern, "g");

/**
 * Recursively traverses the DOM from a starting node, replacing text in text
 * nodes. Element nodes and their event listeners are preserved.
 */
function traverseAndReplace(node: Node): void {
    if (node.nodeType === Node.TEXT_NODE) {
        const originalText = node.nodeValue ?? "";
        const newText = originalText.replace(uncensorRegex, (matched) => {
            return replacementMap[matched] ?? matched;
        });

        if (newText !== originalText) {
            node.nodeValue = newText;
        }

        return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = (node as Element).tagName.toLowerCase();

        if (tagName === "script" || tagName === "style") {
            return;
        }

        for (const child of node.childNodes) {
            traverseAndReplace(child);
        }
    }
}

/**
 * Replaces censored words within a target element using safe DOM traversal.
 */
function applyUncensor(targetElement: Element): void {
    if (!targetElement || targetElement.hasAttribute(PROCESSED_MARKER)) {
        return;
    }

    traverseAndReplace(targetElement);
    targetElement.setAttribute(PROCESSED_MARKER, "true");

    log("script applied to chapter.", targetElement);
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
