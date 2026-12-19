import { calculateTopOffset } from "../web_ide/editor/src/classes/calculators/calculateTopOffsetForLine.js";

test('Find the topOffset for line with id 1', () => {
    const topOffset = calculateTopOffset(1)
    expect(topOffset).toBe(28.8)
})