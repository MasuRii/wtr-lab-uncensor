/**
 * Debug logging helper for the WTR Lab Uncensor userscript.
 * The logging toggle is persisted via the userscript manager storage API
 * and surfaced through a registered menu command.
 *
 * Logging is enriched with categorized methods so console output is easy to
 * scan: replacements are grouped per chapter with a summary header, individual
 * before → after diffs, and source attribution (exact match vs fallback).
 */

const LOGGING_STORAGE_KEY = "wtrLabUncensor_loggingEnabled";

let loggingEnabled = GM_getValue(LOGGING_STORAGE_KEY, false);

export function isLoggingEnabled(): boolean {
    return loggingEnabled;
}

export function toggleLogging(): void {
    loggingEnabled = !loggingEnabled;
    GM_setValue(LOGGING_STORAGE_KEY, loggingEnabled);
    alert(`WTR Lab Uncensor logging is now ${loggingEnabled ? "ENABLED" : "DISABLED"}.`);
}

/** Standard prefix for all log lines. */
const PREFIX = "WTR Lab Uncensor";

/**
 * Logs a general informational message.
 */
export function log(message: string, ...args: unknown[]): void {
    if (!loggingEnabled) {
        return;
    }

    console.log(`[${PREFIX}] ${message}`, ...args);
}

/**
 * Logs a group header for a batch of replacements (e.g. one chapter body).
 * Opens a collapsible console group.
 */
export function logGroup(label: string): void {
    if (!loggingEnabled) {
        return;
    }

    console.groupCollapsed(`[${PREFIX}] ${label}`);
}

/**
 * Logs a group header that is expanded by default (for summaries).
 */
export function logGroupExpanded(label: string): void {
    if (!loggingEnabled) {
        return;
    }

    console.group(`[${PREFIX}] ${label}`);
}

/**
 * Closes the current console group.
 */
export function logGroupEnd(): void {
    if (!loggingEnabled) {
        return;
    }

    console.groupEnd();
}

/**
 * Logs a single replacement with before → after diff and source attribution.
 *
 * @param original  The censored text as found in the DOM.
 * @param replaced  The uncensored text written back.
 * @param source    Whether this was an exact dictionary match or a fallback decode.
 */
export function logReplacement(original: string, replaced: string, source: "exact" | "fallback"): void {
    if (!loggingEnabled) {
        return;
    }

    const tag = source === "exact" ? "exact" : "fallback";
    console.log(`  %c${original}%c → %c${replaced}%c  [${tag}]`,
        "color:#e74c3c;font-weight:bold", "", "color:#2ecc71;font-weight:bold", "");
}

/**
 * Logs a summary line with a total count.
 */
export function logSummary(count: number, label: string): void {
    if (!loggingEnabled) {
        return;
    }

    const color = count > 0 ? "color:#3498db;font-weight:bold" : "color:#95a5a6";
    console.log(`%c${label}: ${count}%c`, color, "");
}

/**
 * Logs a warning (always visible, not gated by loggingEnabled).
 */
export function logWarn(message: string, ...args: unknown[]): void {
    console.warn(`[${PREFIX}] ${message}`, ...args);
}
