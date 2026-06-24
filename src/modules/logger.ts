/**
 * Debug logging helper for the WTR Lab Uncensor userscript.
 * The logging toggle is persisted via the userscript manager storage API
 * and surfaced through a registered menu command.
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

export function log(message: string, ...args: unknown[]): void {
    if (!loggingEnabled) {
        return;
    }

    console.log(`WTR Lab Uncensor: ${message}`, ...args);
}
