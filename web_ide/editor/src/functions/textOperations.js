import { findCaretCurrentPositionInTextV2 } from "../classes/calculators/caretLeftOffsetCalculator.js";

/**
 * 
 * @param {[String]} lines 
 */
export function getPosition(lines) {
    const caret = document.getElementById('caret')
    const content = document.getElementById('content')
    const position = findCaretCurrentPositionInTextV2(caret, lines, content)
    return position
}


export function checkIfThereIsMarker() {
    const marker = document.getElementById('marker')
    if (marker) {
        return true
    }
    return false
}

export function clearMarker() {
    const marker = document.getElementById('marker')
    if (marker) {
        marker.remove()
    }
}