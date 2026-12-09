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
        let line = this.startingSelectionPosition.lineId
        let text = this.startingSelectionPosition.fullText
        let fullWidth = calculateWidthForText(contentElement, text)
        let column = turnWidthToIndexForText(this.startingSelectionPosition.leftOffset, fullWidth, text.length)
        console.log(line, column)
        line = this.endingSelectionPosition.lineId
        text = this.endingSelectionPosition.fullText
        fullWidth = calculateWidthForText(contentElement, text)
        column = turnWidthToIndexForText(this.endingSelectionPosition.leftOffset, fullWidth, text.length)
        console.log(line, column)
    }
}