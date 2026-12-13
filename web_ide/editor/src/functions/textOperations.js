import { findCaretCurrentPositionInTextV2 } from "../classes/calculators/caretLeftOffsetCalculator.js";

/**
 * 
 * @param {[String]} lines 
 * @param {HTMLElement} content
 */
export function getPosition(lines, content) {
    const caret = document.getElementById('caret')
    const position = findCaretCurrentPositionInTextV2(caret, lines, content)
    return position
}


/**
 * 
 * @param {Number} id 
 * @returns {Boolean}
 */
export function checkIfThereIsMarker(id) {
    const marker = document.getElementById(`marker-${id}`)
    if (marker) {
        return true
    }
    return false
}

/**
 * 
 * @param {Number} id 
 */
export function clearMarker(id) {
    const marker = document.getElementById(`marker-${id}`)
    if (marker) {
        marker.remove()
    }
}