import { findCaretCurrentPositionInTextV2 } from "../classes/calculators/caretLeftOffsetCalculator.js";

/**
 * 
 * @param {[String]} lines 
 */
export function getPosition(lines) {
    const caret = document.getElementById('caret')
    const content = document.getElementById('content')
    const position = findCaretCurrentPositionInTextV2(caret, lines, content)
    console.log(position)
    return position
}