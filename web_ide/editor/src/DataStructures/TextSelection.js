import { StartingPoint } from "../classes/dtos/caretDTOs.js";
import turnWidthToIndexForText from "../classes/calculators/offsetToTextCalculator.js";
import calculateWidthForText from "../classes/calculators/widthOfTextCalculator.js";
import { Position, TextPositionRange } from "./TextPosition.js";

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
     * @returns {TextPositionRange}
     */
    translateSelectionRangeIntoTextPositionRange(contentElement) {
        const startingPoint = this._turnPointIntoPosition(this.startingSelectionPosition, contentElement)
        const endingPoint = this._turnPointIntoPosition(this.endingSelectionPosition, contentElement)
        const isReversedOrder = startingPoint.line > endingPoint.line ||
            endingPoint.line == startingPoint.line &&
            endingPoint.column < startingPoint.column
        if (isReversedOrder) {
            return {
                start: endingPoint, end: startingPoint
            }
        }
        else return { start: startingPoint, end: endingPoint }
    }

    /**
     * 
     * @param {StartingPoint} point 
     * @param {HTMLElement} contentElement
     * @returns {Position}
     */
    _turnPointIntoPosition(point, contentElement) {
        let line = point.lineId
        let text = point.fullText
        let fullWidth = calculateWidthForText(contentElement, text)
        let column = turnWidthToIndexForText(point.leftOffset, fullWidth, text.length - 1)
        return { line: line, column: column }
    }


}