/** A small prefix index used by All Autocomplete.
 *
 * This replaces the unmaintained triejs package. Keeping the API limited to
 * the operations the extension uses also removes triejs' vulnerable foounit
 * dependency chain.
 */
export class Trie<T> {
    private entries = new Map<string, T[]>();

    constructor(_options: object = {}) {}

    add(word: string, value: T): void {
        const values = this.entries.get(word) || [];
        values.push(value);
        this.entries.set(word, values);
    }

    find(prefix: string): T[] {
        const result: T[] = [];
        for (const [word, values] of this.entries) {
            if (word.startsWith(prefix)) result.push(...values);
        }
        return result;
    }

    remove(word: string): void {
        this.entries.delete(word);
    }
}
