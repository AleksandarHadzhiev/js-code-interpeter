import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js"
import calculateWidthForText from "./calculators/widthOfTextCalculator.js"
import turnWidthToIndexForText from "./calculators/offsetToTextCalculator.js"
import { StartingPoint } from "./dtos/caretDTOs.js"

const BASE_LINE_HEIGHT = 28.8

export class CustomSelector {
    /**
     * 
     * @param {HTMLElement} contentElement 
     * @param {String} id 
     * @param {Number} lineOfStartingPoint
     */
    constructor(contentElement, id, lineOfStartingPoint) {
        this.contentElement = contentElement
        this.id = id
        this.lineOfStartingPoint = lineOfStartingPoint
    }

    /**
     * 
     * @param {Number} mousePositionY 
     * @param {Number} mousePositionX 
     */
    buildReleasePoint(mousePositionY, mousePositionX) {
        const lineId = Math.floor(mousePositionY / BASE_LINE_HEIGHT)
        const top = calculateTopOffset(lineId)
        const text = document.getElementById(`${lineId}-${this.id}`).textContent
        const left = this._calculateLeftOffset(text, mousePositionX, lineId)
        return new StartingPoint(this.id, lineId, top, left, text)
    }

    _calculateLeftOffset(text, mouseXPosition, lineId) {
        const fullWidht = calculateWidthForText(this.contentElement, text)
        const index = turnWidthToIndexForText(mouseXPosition, fullWidht, text.length - 1)
        const substract = text.substring(0, index)
        let left = calculateWidthForText(this.contentElement, substract)
        if (this._isEndOfLineOnSelectingUp(index, text, lineId)) left === 0
        return left
    }

    /**
     * 
     * @param {Number} index 
     * @param {String} text 
     * @param {Number} lineId
     * @returns {Boolean}
     */
    _isEndOfLineOnSelectingUp(index, text, lineId) {
        return this._isBeforeTheLineWhereSelectionStarted(lineId)
            && this._isAtEndOfLine(index, text)
    }

    /**
     * 
     * @param {Number} index 
     * @param {String} text 
     * @returns {Boolean}
     */
    _isAtEndOfLine(index, text) {
        return index == text.length - 1
    }

    /**
     * 
     * @param {Number} lineId 
     * @returns {Boolean}
     */
    _isBeforeTheLineWhereSelectionStarted(lineId) {
        return this.lineOfStartingPoint > lineId
    }

    /**
     * 
     * @param {Number} mousePositionY 
     * @param {Number} mousePositionX 
     */
    buildStartingPoint(mousePositionY, mousePositionX) {
        const lineId = Math.floor(mousePositionY / BASE_LINE_HEIGHT)
        this.lineOfStartingPoint = lineId
        const top = calculateTopOffset(lineId)
        const text = document.getElementById(`${lineId}-${this.id}`).textContent
        const left = this._calculateLeftOffset(text, mousePositionX, lineId)
        return new StartingPoint(this.id, lineId, top, left, text)
    }
}