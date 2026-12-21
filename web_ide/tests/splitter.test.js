import * as fc from "fast-check";
import WordsSplitter from "../editor/src/classes/words/WordsSplitter.js";

// Property-based test, runs a 100 times with different values each time.
test('splits randomly generated realistic code lines accurately', () => {
    const splitter = new WordsSplitter();

    // 1. Match \b\w+\b strictly (no '$' allowed)
    const identifierArb = fc.stringMatching(/^[a-zA-Z_][a-zA-Z0-9_]*$/);
    const numberArb = fc.stringMatching(/^[0-9]+$/);

    // 2. Single-character whitespace only (old regex splits '  ' into [' ', ' '])
    const spaceArb = fc.constantFrom(' ', '\t');
    const symbolArb = fc.constantFrom('=', ';', '+', '-', '(', ')');

    // 3. Alternate words/numbers with single spaces/symbols
    const tokenPairArb = fc.tuple(
        fc.oneof(identifierArb, numberArb),
        fc.oneof(spaceArb, symbolArb)
    );

    const lineGenerator = fc.array(tokenPairArb, { minLength: 1, maxLength: 15 })
        .map((pairs) => pairs.flat());


    fc.assert(
        fc.property(lineGenerator, (expectedTokens) => {
            const line = expectedTokens.join('');

            const actualTokens = splitter.splitLineIntoWords(line);

            expect(actualTokens).toStrictEqual(expectedTokens);
        })
    );
});
