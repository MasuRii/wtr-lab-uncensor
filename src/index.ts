/**
 * WTR Lab Uncensor — entry point.
 *
 * Replaces censored words with their uncensored counterparts on wtr-lab.com
 * chapter pages for a better reading experience, without breaking site
 * functionality.
 */

import { toggleLogging } from "./modules/logger";
import { observeChapterMutations, processAllVisibleChapters } from "./modules/uncensor";

// Register the userscript manager menu command for toggling debug logging.
GM_registerMenuCommand("Toggle Logging", toggleLogging);

// Observe dynamically loaded chapter content.
observeChapterMutations();

// Process any chapter bodies already present in the DOM.
setTimeout(processAllVisibleChapters, 500);
