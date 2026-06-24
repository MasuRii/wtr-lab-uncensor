/**
 * Aho-Corasick string-matching automaton.
 *
 * Builds a deterministic finite automaton from a set of keyword patterns, then
 * scans input text in a single O(n + m) pass (n = text length, m = total
 * matches) regardless of how many patterns exist. This is asymptotically
 * superior to a giant `|`-joined alternation regex, whose cost grows with the
 * number of patterns due to backtracking.
 *
 * Used by the uncensor engine to find all censored-token occurrences in a text
 * node's value in one linear scan. Patterns are matched case-insensitively by
 * lowercasing both the patterns (at build time) and the input (at search time);
 * the original cased text is preserved by the caller for case reconstruction.
 *
 * No runtime dependencies — pure TypeScript, suitable for a bundled userscript.
 */

/** A single match: the start/end indices (in the searched text) and the pattern. */
export interface AcMatch {
    /** Inclusive start index in the searched string. */
    start: number;
    /** Exclusive end index in the searched string. */
    end: number;
    /** The matched pattern (as supplied to the constructor, before any lowercasing). */
    pattern: string;
}

interface AcNode {
    /** Children keyed by character. */
    goto: Map<string, number>;
    /** Failure link — longest proper suffix that is also a pattern prefix. */
    fail: number;
    /** Output patterns that end at this node (longest-first). */
    outputs: string[];
}

export class AhoCorasick {
    private readonly nodes: AcNode[] = [];
    /** Whether patterns were lowercased at build time. */
    private readonly caseInsensitive: boolean;

    /**
     * Build the automaton from a set of patterns.
     *
     * Patterns are stored lowercased when `caseInsensitive` is true; callers
     * must pass lowercased search text to `search` in that case. The original
     * (pre-lowercase) pattern string is returned in `AcMatch.pattern`.
     */
    constructor(patterns: readonly string[], caseInsensitive = true) {
        this.caseInsensitive = caseInsensitive;
        this.nodes.push(this.makeNode());

        for (const rawPattern of patterns) {
            if (rawPattern.length === 0) {
                continue;
            }
            const pattern = caseInsensitive ? rawPattern.toLowerCase() : rawPattern;
            this.insert(pattern);
        }

        this.buildFailLinks();
    }

    private makeNode(): AcNode {
        return { goto: new Map(), fail: 0, outputs: [] };
    }

    private insert(pattern: string): void {
        let current = 0;

        for (const char of pattern) {
            let next = this.nodes[current].goto.get(char);

            if (next === undefined) {
                next = this.nodes.length;
                this.nodes.push(this.makeNode());
                this.nodes[current].goto.set(char, next);
            }

            current = next;
        }

        this.nodes[current].outputs.push(pattern);
    }

    private buildFailLinks(): void {
        const queue: number[] = [];

        // Depth-1 nodes fail to root.
        for (const child of this.nodes[0].goto.values()) {
            this.nodes[child].fail = 0;
            queue.push(child);
        }

        // BFS over remaining nodes.
        while (queue.length > 0) {
            const node = queue.shift() as number;

            for (const [char, child] of this.nodes[node].goto) {
                queue.push(child);

                let fail = this.nodes[node].fail;

                while (fail !== 0 && !this.nodes[fail].goto.has(char)) {
                    fail = this.nodes[fail].fail;
                }

                const failTarget = this.nodes[fail].goto.get(char);
                this.nodes[child].fail = failTarget !== undefined && failTarget !== child
                    ? failTarget
                    : 0;

                // Inherit outputs from the failure node (suffix matches).
                this.nodes[child].outputs = this.nodes[child].outputs.concat(
                    this.nodes[this.nodes[child].fail].outputs,
                );
            }
        }
    }

    /** Follow the goto transition, using fail links when no direct child exists. */
    private goto(node: number, char: string): number {
        while (node !== 0 && !this.nodes[node].goto.has(char)) {
            node = this.nodes[node].fail;
        }

        const next = this.nodes[node].goto.get(char);
        return next !== undefined ? next : 0;
    }

    /**
     * Scan `text` and return all pattern matches.
     *
     * When `caseInsensitive` was set, the caller must pass already-lowercased
     * text. Matches are returned in left-to-right order of their end position.
     */
    search(text: string): AcMatch[] {
        const matches: AcMatch[] = [];
        let node = 0;

        for (let i = 0; i < text.length; i++) {
            const char = this.caseInsensitive ? text[i].toLowerCase() : text[i];
            node = this.goto(node, char);

            if (this.nodes[node].outputs.length > 0) {
                for (const pattern of this.nodes[node].outputs) {
                    const start = i - pattern.length + 1;
                    matches.push({ start, end: i + 1, pattern });
                }
            }
        }

        return matches;
    }
}
