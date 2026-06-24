// ==UserScript==
// @name WTR Lab Uncensor
// @description Replaces censored words with their uncensored counterparts on wtr-lab.com chapter pages for a better reading experience, without breaking site functionality.
// @version 1.2.3
// @author MasuRii
// @supportURL https://github.com/MasuRii/wtr-lab-uncensor/issues
// @match https://wtr-lab.com/en/novel/*/*/*
// @grant GM_registerMenuCommand
// @grant GM_getValue
// @grant GM_setValue
// @homepageURL https://github.com/MasuRii/wtr-lab-uncensor
// @icon https://www.google.com/s2/favicons?sz=64&domain=wtr-lab.com
// @license MIT
// @namespace http://tampermonkey.net/
// @run-at document-idle
// ==/UserScript==

/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/modules/censorData.ts"
/*!***********************************!*\
  !*** ./src/modules/censorData.ts ***!
  \***********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CENSOR_DATA: () => (/* binding */ CENSOR_DATA)
/* harmony export */ });
const CENSOR_DATA = [
    { censored: "B*stard", uncensored: "Bastard" },
    { censored: "Bulls**t", uncensored: "Bullshit" },
    { censored: "D*mn", uncensored: "Damn" },
    { censored: "F**K", uncensored: "FUCK" },
    { censored: "F*CK", uncensored: "FUCK" },
    { censored: "F*cking", uncensored: "Fucking" },
    { censored: "Motherf*cking", uncensored: "Motherfucking" },
    { censored: "P*ss", uncensored: "Piss" },
    { censored: "Scr*w", uncensored: "Screw" },
    { censored: "a**es", uncensored: "asses" },
    { censored: "assh*le", uncensored: "asshole" },
    { censored: "b**tards", uncensored: "bastards" },
    { censored: "b*stard", uncensored: "bastard" },
    { censored: "b*stards", uncensored: "bastards" },
    { censored: "b*tchy", uncensored: "bitchy" },
    { censored: "bulls**t", uncensored: "bullshit" },
    { censored: "bullsh*ting", uncensored: "bullshitting" },
    { censored: "d*mn", uncensored: "damn" },
    { censored: "dumb***es", uncensored: "dumbasses" },
    { censored: "dumb*ss", uncensored: "dumbass" },
    { censored: "f****r", uncensored: "fucker" },
    { censored: "f**ked", uncensored: "fucked" },
    { censored: "f**king", uncensored: "fucking" },
    { censored: "f*cker", uncensored: "fucker" },
    { censored: "idi*t", uncensored: "idiot" },
    { censored: "motherf**kers", uncensored: "motherfuckers" },
    { censored: "p*ss", uncensored: "piss" },
    { censored: "p*ssed", uncensored: "pissed" },
    { censored: "r*ped", uncensored: "raped" },
    { censored: "s***hole", uncensored: "shithole" },
    { censored: "s**t", uncensored: "shit" },
    { censored: "sh***y", uncensored: "shitty" },
    { censored: "sh*tless", uncensored: "shitless" },
    { censored: "sh*tty", uncensored: "shitty" },
    { censored: "A**hole", uncensored: "Asshole" },
    { censored: "B*****d", uncensored: "Bastard" },
    { censored: "B***h", uncensored: "Bitch" },
    { censored: "B*Tch", uncensored: "BiTch" },
    { censored: "B*tch", uncensored: "Bitch" },
    { censored: "Bullsh*t", uncensored: "Bullshit" },
    { censored: "D**n", uncensored: "Damn" },
    { censored: "F**k", uncensored: "Fuck" },
    { censored: "F*ck", uncensored: "Fuck" },
    { censored: "Motherf*cker", uncensored: "Motherfucker" },
    { censored: "Sh*t", uncensored: "Shit" },
    { censored: "a**hole", uncensored: "asshole" },
    { censored: "a**holes", uncensored: "assholes" },
    { censored: "a*s", uncensored: "ass" },
    { censored: "a*ses", uncensored: "asses" },
    { censored: "an*s", uncensored: "anus" },
    { censored: "an*ses", uncensored: "anuses" },
    { censored: "as*es", uncensored: "asses" },
    { censored: "as*ses", uncensored: "asses" },
    { censored: "b*****d", uncensored: "bastardd" },
    { censored: "b***h", uncensored: "bitch" },
    { censored: "b**bs", uncensored: "boobs" },
    { censored: "b*tch", uncensored: "bitch" },
    { censored: "b*tches", uncensored: "bitches" },
    { censored: "b*tt", uncensored: "butt" },
    { censored: "bl*wjob", uncensored: "blowjob" },
    { censored: "bo*bs", uncensored: "boobs" },
    { censored: "bullsh*t", uncensored: "bullshit" },
    { censored: "bullsh*tting", uncensored: "bullshitting" },
    { censored: "c**p", uncensored: "crap" },
    { censored: "c*ck", uncensored: "cock" },
    { censored: "c*cks", uncensored: "cocks" },
    { censored: "d**n", uncensored: "damn" },
    { censored: "d*ck", uncensored: "dick" },
    { censored: "d*cks", uncensored: "dicks" },
    { censored: "f**k", uncensored: "fuck" },
    { censored: "f*ck", uncensored: "fuck" },
    { censored: "f*cked", uncensored: "fucked" },
    { censored: "f*cking", uncensored: "fucking" },
    { censored: "h*rd", uncensored: "hard" },
    { censored: "m*sturbating", uncensored: "masturbating" },
    { censored: "motherf*cker", uncensored: "motherfucker" },
    { censored: "motherf*cking", uncensored: "motherfucking" },
    { censored: "org*sm", uncensored: "orgasm" },
    { censored: "p*bic", uncensored: "pubic" },
    { censored: "p*nes", uncensored: "penes" },
    { censored: "p*nile", uncensored: "penile" },
    { censored: "p*nis", uncensored: "penes" },
    { censored: "p*rn", uncensored: "porn" },
    { censored: "s*x", uncensored: "sex" },
    { censored: "s*xual", uncensored: "sexual" },
    { censored: "sh*t", uncensored: "shit" },
    { censored: "sl*t", uncensored: "slut" },
    { censored: "t*ts", uncensored: "tits" },
    { censored: "w*ener", uncensored: "wiener" },
    { censored: "wh*rehouses", uncensored: "whorehouses" },
    { censored: "Bull***", uncensored: "Bullshit" },
    { censored: "Bulls**", uncensored: "Bullshit" },
    { censored: "Bullsh*", uncensored: "Bullshit" },
    { censored: "Godd*", uncensored: "Goddamn" },
    { censored: "Motherf*", uncensored: "Motherfucker" },
    { censored: "Scr*", uncensored: "Screw" },
    { censored: "Sh*", uncensored: "Shit" },
    { censored: "assh*", uncensored: "asshole" },
    { censored: "bulls**", uncensored: "bullshit" },
    { censored: "bullsh*", uncensored: "bullshit" },
    { censored: "dumb***", uncensored: "dumbass" },
    { censored: "idi*", uncensored: "idiot" },
    { censored: "motherf*", uncensored: "motherfucker" },
    { censored: "motherf**", uncensored: "motherfucker" },
    { censored: "****r", uncensored: "fucker" },
    { censored: "***hole", uncensored: "asshole" },
    { censored: "**K", uncensored: "FUCK" },
    { censored: "**hole", uncensored: "asshole" },
    { censored: "**k", uncensored: "fuck" },
    { censored: "**ked", uncensored: "fucked" },
    { censored: "**kers", uncensored: "fuckers" },
    { censored: "**king", uncensored: "fucking" },
    { censored: "**tards", uncensored: "bastards" },
    { censored: "*CK", uncensored: "FUCK" },
    { censored: "*Ck", uncensored: "FUCk" },
    { censored: "*Tch", uncensored: "BiTch" },
    { censored: "*ck", uncensored: "Fuck" },
    { censored: "*cked", uncensored: "fucked" },
    { censored: "*cker", uncensored: "fucker" },
    { censored: "*cking", uncensored: "fucking" },
    { censored: "*cks", uncensored: "fucks" },
    { censored: "*mn", uncensored: "damn" },
    { censored: "*nis", uncensored: "penis" },
    { censored: "*ped", uncensored: "raped" },
    { censored: "*rn", uncensored: "porn" },
    { censored: "*ssed", uncensored: "assed" },
    { censored: "*stard", uncensored: "bastard" },
    { censored: "*stards", uncensored: "bastards" },
    { censored: "*tch", uncensored: "bitch" },
    { censored: "*tches", uncensored: "bitches" },
    { censored: "*tchy", uncensored: "bitchy" },
    { censored: "*tless", uncensored: "shitless" },
    { censored: "*tty", uncensored: "shitty" },
    { censored: "Godd*mn", uncensored: "Goddamn" },
    { censored: "f***", uncensored: "fuck" },
    { censored: "f******", uncensored: "fucking" },
    { censored: "F*Ck", uncensored: "Fuck" },
    { censored: "s***", uncensored: "shit" },
    { censored: "Bull***t", uncensored: "Bullshit" },
    { censored: "bada**", uncensored: "badass" },
    { censored: "smarta**", uncensored: "smartass" },
    { censored: "Bullsh**", uncensored: "Bullshit" },
    { censored: "F * ck", uncensored: "Fuck" },
    { censored: "d * ck", uncensored: "dick" },
    { censored: "*ss", uncensored: "ass" },
    { censored: "*sses", uncensored: "asses" },
    { censored: "*sshole", uncensored: "asshole" },
    { censored: "*ssholes", uncensored: "assholes" },
    { censored: "bada**.", uncensored: "badass." },
    { censored: "f***?", uncensored: "fuck?" },
    { censored: "s***,", uncensored: "shit," },
    { censored: "a**!", uncensored: "ass!" },
    { censored: "Bullsh**!", uncensored: "Bullshit!" },
    { censored: "bullsh*tting.", uncensored: "bullshitting." },
    { censored: "sh*tting", uncensored: "shitting" },
    { censored: "bullsh*tting!\"", uncensored: "bullshitting!\"" },
    { censored: "sh*ting", uncensored: "shitting" },
    { censored: "d * mned", uncensored: "damned" },
    { censored: "sh * t!", uncensored: "shit!" },
    { censored: "sh * t", uncensored: "shit" },
    { censored: "a * s!", uncensored: "ass!" },
    { censored: "a * s", uncensored: "ass" },
    { censored: "B * tch,\"", uncensored: "Bitch,\"" },
    { censored: "B * tch,", uncensored: "Bitch," },
    { censored: "B * tch", uncensored: "Bitch" },
    { censored: "F * cking", uncensored: "Fucking" },
    { censored: "B * stard,", uncensored: "Bastard," },
    { censored: "B * stard", uncensored: "Bastard" },
    { censored: "a**!\"", uncensored: "ass!\"" },
    { censored: "a**.", uncensored: "ass." },
    { censored: "B*llshit", uncensored: "Bullshit" },
    { censored: "F*cK", uncensored: "FucK" },
    { censored: "F*k", uncensored: "Fuck" },
    { censored: "F*uk", uncensored: "Fuck" },
    { censored: "r*tards", uncensored: "retards" },
    { censored: "D*MMIT", uncensored: "DAMMIT" },
    { censored: "D*MN", uncensored: "DAMN" },
    { censored: "D*MNIT", uncensored: "DAMNIT" },
    { censored: "D*mmit", uncensored: "Damnit" },
    { censored: "F***ING", uncensored: "FUCKING" },
    { censored: "SH*T", uncensored: "SHIT" },
    { censored: "b*tiches", uncensored: "bitches" },
    { censored: "d*mmit", uncensored: "damnit" },
    { censored: "f*king", uncensored: "fucking" },
    { censored: "h*ll", uncensored: "hell" },
    { censored: "F***!", uncensored: "Fuck!" },
    { censored: "B*stards", uncensored: "Bastards" },
    { censored: "bad*ss", uncensored: "badass" },
    { censored: "bad-*ss", uncensored: "badass" },
    { censored: "b****es", uncensored: "bitches" },
    { censored: "f*cked-up", uncensored: "fucked-up" },
    { censored: "Motherf***er", uncensored: "Motherfucker" },
    { censored: "b****,", uncensored: "bitch," },
    { censored: "son of a ****.", uncensored: "son of a bitch." },
    { censored: "****ing", uncensored: "fucking" },
    { censored: "Motherf***", uncensored: "Motherfucker" },
    { censored: "b****", uncensored: "bitch" },
    { censored: "Fuc*ing", uncensored: "Fucking" },
    { censored: "fu*k", uncensored: "fuck" },
    { censored: "Fuc*", uncensored: "Fuck" },
    { censored: "fu*", uncensored: "fuck" },
    { censored: "F*ckChens", uncensored: "FuckChens" },
    { censored: "Fu*k", uncensored: "Fuck" },
    { censored: "b**ch", uncensored: "bitch" },
    { censored: "motherf***er", uncensored: "motherfucker" },
    { censored: "as*holes", uncensored: "assholes" },
    { censored: "bast*rds", uncensored: "bastards" },
    { censored: "fu*ked", uncensored: "fucked" },
    { censored: "fu*ked-up", uncensored: "fucked-up" },
    { censored: "rottenbast*ards", uncensored: "rottenbastards" },
    { censored: "bast*rd", uncensored: "bastard" },
    { censored: "dr*g", uncensored: "drug" },
    { censored: "dr*gs", uncensored: "drugs" },
    { censored: "pr*n", uncensored: "porn" },
    { censored: "r*pe", uncensored: "rape" },
    { censored: "rap*d", uncensored: "raped" },
    { censored: "rap*st", uncensored: "rapist" },
    { censored: "r*ping", uncensored: "raping" },
    { censored: "F*ckers", uncensored: "Fuckers" },
    { censored: "b*lly", uncensored: "bully" },
    { censored: "p*rvert", uncensored: "pervert" },
    { censored: "s**cide", uncensored: "suicide" },
    { censored: "t*rturing", uncensored: "torturing" },
    { censored: "motherf***ing", uncensored: "motherfucking" },
];


/***/ },

/***/ "./src/modules/logger.ts"
/*!*******************************!*\
  !*** ./src/modules/logger.ts ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isLoggingEnabled: () => (/* binding */ isLoggingEnabled),
/* harmony export */   log: () => (/* binding */ log),
/* harmony export */   toggleLogging: () => (/* binding */ toggleLogging)
/* harmony export */ });
/**
 * Debug logging helper for the WTR Lab Uncensor userscript.
 * The logging toggle is persisted via the userscript manager storage API
 * and surfaced through a registered menu command.
 */
const LOGGING_STORAGE_KEY = "wtrLabUncensor_loggingEnabled";
let loggingEnabled = GM_getValue(LOGGING_STORAGE_KEY, false);
function isLoggingEnabled() {
    return loggingEnabled;
}
function toggleLogging() {
    loggingEnabled = !loggingEnabled;
    GM_setValue(LOGGING_STORAGE_KEY, loggingEnabled);
    alert(`WTR Lab Uncensor logging is now ${loggingEnabled ? "ENABLED" : "DISABLED"}.`);
}
function log(message, ...args) {
    if (!loggingEnabled) {
        return;
    }
    console.log(`WTR Lab Uncensor: ${message}`, ...args);
}


/***/ },

/***/ "./src/modules/uncensor.ts"
/*!*********************************!*\
  !*** ./src/modules/uncensor.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   observeChapterMutations: () => (/* binding */ observeChapterMutations),
/* harmony export */   processAllVisibleChapters: () => (/* binding */ processAllVisibleChapters)
/* harmony export */ });
/* harmony import */ var _censorData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./censorData */ "./src/modules/censorData.ts");
/* harmony import */ var _logger__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./logger */ "./src/modules/logger.ts");
/**
 * DOM traversal and replacement engine for the WTR Lab Uncensor userscript.
 * Walks text nodes inside chapter bodies and replaces censored tokens with
 * their uncensored counterparts while preserving element nodes and listeners.
 */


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
const replacementMap = _censorData__WEBPACK_IMPORTED_MODULE_0__.CENSOR_DATA.reduce((acc, item) => {
    acc[item.censored] = item.uncensored;
    return acc;
}, {});
// Escape regex metacharacters so censored tokens match literally.
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// Sort by length descending so longer words are matched before substrings
// (e.g. "bullsh*t" wins over "sh*t").
const censoredWordsPattern = _censorData__WEBPACK_IMPORTED_MODULE_0__.CENSOR_DATA
    .map((item) => escapeRegex(item.censored))
    .sort((a, b) => b.length - a.length)
    .join("|");
const uncensorRegex = new RegExp(censoredWordsPattern, "g");
/**
 * Recursively traverses the DOM from a starting node, replacing text in text
 * nodes. Element nodes and their event listeners are preserved.
 */
function traverseAndReplace(node) {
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
        const tagName = node.tagName.toLowerCase();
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
function applyUncensor(targetElement) {
    if (!targetElement || targetElement.hasAttribute(PROCESSED_MARKER)) {
        return;
    }
    traverseAndReplace(targetElement);
    targetElement.setAttribute(PROCESSED_MARKER, "true");
    (0,_logger__WEBPACK_IMPORTED_MODULE_1__.log)("script applied to chapter.", targetElement);
}
/**
 * Finds and processes all chapter bodies currently in the DOM.
 */
function processAllVisibleChapters() {
    const chapterBodies = document.querySelectorAll(CHAPTER_BODY_SELECTOR);
    chapterBodies.forEach(applyUncensor);
}
/**
 * Registers a MutationObserver that reprocesses chapter bodies whenever the
 * site injects new content into the document.
 */
function observeChapterMutations() {
    const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node;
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


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modules_logger__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/logger */ "./src/modules/logger.ts");
/* harmony import */ var _modules_uncensor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/uncensor */ "./src/modules/uncensor.ts");
/**
 * WTR Lab Uncensor — entry point.
 *
 * Replaces censored words with their uncensored counterparts on wtr-lab.com
 * chapter pages for a better reading experience, without breaking site
 * functionality.
 */


// Register the userscript manager menu command for toggling debug logging.
GM_registerMenuCommand("Toggle Logging", _modules_logger__WEBPACK_IMPORTED_MODULE_0__.toggleLogging);
// Observe dynamically loaded chapter content.
(0,_modules_uncensor__WEBPACK_IMPORTED_MODULE_1__.observeChapterMutations)();
// Process any chapter bodies already present in the DOM.
setTimeout(_modules_uncensor__WEBPACK_IMPORTED_MODULE_1__.processAllVisibleChapters, 500);

})();

/******/ })()
;