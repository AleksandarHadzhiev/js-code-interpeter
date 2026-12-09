import { StartingPoint } from "../classes/dtos/caretDTOs.js";
import turnWidthToIndexForText from "../classes/calculators/offsetToTextCalculator.js";
import calculateWidthForText from "../classes/calculators/widthOfTextCalculator.js";

export class TextSelectionRnage {
    /**
     * 
     * @param {StartingPoint} startingSelectionPosition 
     * @param {StartingPoint} endingSelectionPosition 
     */
    constructor(startingSelectionPosition, endingSelectionPosition) {
        this.startingSelectionPosition = startingSelectionPosition
        this.endingSelectionPosition = endingSelectionPosition
    }

    /**
     * 
     * @param {HTMLElement} contentElement 
     */
    reformIntoToPosition(contentElement) {
        const startingPoint = this._turnPointIntoPosition(this.startingSelectionPosition, contentElement)
        const endingPoint = this._turnPointIntoPosition(this.endingSelectionPosition, contentElement)
    }

    /**
     * 
     * @param {StartingPoint} point 
     * @param {HTMLElement} contentElement
     */
    _turnPointIntoPosition(point, contentElement) {
        let line = point.lineId
        let text = point.fullText
        let fullWidth = calculateWidthForText(contentElement, text)
        let column = turnWidthToIndexForText(point.leftOffset, fullWidth, text.length)
        return { line: line, column: column }
    }
}