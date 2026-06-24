/**
 * Conservative single-candidate fallback decoder.
 *
 * Supplements exact dictionary matching by attempting to reconstruct censored
 * tokens that are NOT in `CENSOR_DATA`. It uses a constrained profanity-only
 * word list and accepts a guess **only if exactly one candidate word matches**
 * on (length + all preserved letters at their positions). If zero or multiple
 * candidates match, the text is left unchanged — this guarantees effectively
 * 0% false positives while adding coverage for novel censoring variants the
 * site may introduce.
 *
 * This is a supplement to exact matching, never a replacement.
 */

/**
 * Canonical profanity / censored-word list used for single-candidate
 * reconstruction. Sourced from the original empirical dictionary plus
 * cross-referenced against public profanity datasets:
 *   - RobertJGabriel/Google-profanity-words (705★, MIT)
 *   - rominf/profanity-filter (171★, MIT)
 *   - Surge AI profanity dataset (1600+ entries, MIT)
 *   - Wiktionary "English censored spellings" category
 *
 * Curated for the web-novel translation context: includes profanity, sexual
 * terms, bodily-function terms, and mild insults commonly censored on
 * translation sites. Extreme slurs, brand names, and non-English terms are
 * excluded. Short ambiguous words (e.g. `sod`, `vag`, `jerk`, `strip`) that
 * would produce false positives via single-candidate matching are omitted.
 */
export const PROFANITY_WORDS: readonly string[] = [
    "anal",
    "arse",
    "arsehole",
    "ass",
    "asses",
    "asshole",
    "assholes",
    "bastard",
    "bastards",
    "bitch",
    "bitches",
    "bitching",
    "bitchy",
    "bloody",
    "blowjob",
    "blowjobs",
    "bollocks",
    "boob",
    "boobies",
    "boobs",
    "breasts",
    "bugger",
    "bullshit",
    "bullshitting",
    "butt",
    "butthole",
    "butts",
    "cock",
    "cocks",
    "crap",
    "crappy",
    "cum",
    "cumming",
    "cunt",
    "cunts",
    "dammit",
    "damn",
    "damnit",
    "dick",
    "dicks",
    "dildo",
    "dildos",
    "drug",
    "drugs",
    "dumbass",
    "dumbasses",
    "erection",
    "fag",
    "faggot",
    "fuck",
    "fucked",
    "fucker",
    "fuckers",
    "fuckoff",
    "fucks",
    "fucking",
    "goddammit",
    "goddamn",
    "grope",
    "groper",
    "handjob",
    "hardon",
    "hell",
    "horny",
    "idiot",
    "jackass",
    "jackasses",
    "jackoff",
    "jerkoff",
    "jizz",
    "knob",
    "knobhead",
    "masturbate",
    "masturbating",
    "masturbation",
    "milf",
    "mofo",
    "motherfucker",
    "motherfuckers",
    "motherfucking",
    "nuts",
    "nutsack",
    "orgasm",
    "orgasms",
    "pecker",
    "penes",
    "penile",
    "penis",
    "pervert",
    "perverts",
    "piss",
    "pissed",
    "pissing",
    "porn",
    "porno",
    "prick",
    "pricks",
    "pube",
    "pubes",
    "pubic",
    "pussy",
    "rape",
    "raped",
    "raping",
    "rapist",
    "rectum",
    "retard",
    "retarded",
    "retards",
    "screw",
    "screwed",
    "screwing",
    "scrotum",
    "sex",
    "sexual",
    "shag",
    "shagged",
    "shit",
    "shithole",
    "shitless",
    "shits",
    "shitting",
    "shitty",
    "slut",
    "sluts",
    "slutty",
    "smegma",
    "spunk",
    "suck",
    "sucking",
    "suicide",
    "tit",
    "tits",
    "titties",
    "titty",
    "torturing",
    "tosser",
    "twat",
    "vagina",
    "vaginas",
    "violated",
    "wank",
    "wanker",
    "wanking",
    "whore",
    "whorehouses",
    "whores",
    "wiener",
    "wienie",
    "willy",
];

/**
 * Characters treated as censoring-mask wildcards. Only common masking
 * characters qualify — NOT punctuation like commas, periods, or quotes,
 * which prevents false positives on tokens like `will,` or `"No,`.
 */
const MASK_CHARS = /[*#@$_^~]/;

/**
 * Attempts to reconstruct a single censored token.
 *
 * `censored` may contain mask characters (`*`, `#`, `@`, `$`, `_`, `^`, `~`)
 * in place of unknown letters. Returns the matching word if exactly one
 * candidate fits, or `null` if zero or multiple candidates match
 * (ambiguous → safe skip).
 *
 * Matching criteria:
 *   1. Same length as the censored token.
 *   2. The token must contain at least one mask character (otherwise it's
 *      not censored and should not be decoded).
 *   3. Every non-mask character matches positionally (case-insensitive).
 *
 * @param censored The masked token (e.g. `f**k`, `*ck`, `s**t`).
 * @returns The unique matching profanity word, or `null` if ambiguous/no match.
 */
export function decodeSingleCandidate(censored: string): string | null {
    const lower = censored.toLowerCase();

    // Reject tokens that don't contain any mask characters — they're not censored.
    let hasMask = false;
    for (const ch of lower) {
        if (MASK_CHARS.test(ch)) {
            hasMask = true;
            break;
        }
    }
    if (!hasMask) {
        return null;
    }

    const candidates: string[] = [];

    for (const word of PROFANITY_WORDS) {
        if (word.length !== lower.length) {
            continue;
        }

        let match = true;

        for (let i = 0; i < lower.length; i++) {
            const c = lower[i];

            // Only recognized mask characters are treated as wildcards.
            // Punctuation and other non-letter chars cause a mismatch.
            if (MASK_CHARS.test(c)) {
                continue;
            }

            if (word[i] !== c) {
                match = false;
                break;
            }
        }

        if (match) {
            candidates.push(word);
        }
    }

    return candidates.length === 1 ? candidates[0] : null;
}
