import SearchReplaceHandler from "./searchReplace/searchReplaceHandler.js"
import { findCaretCurrentPositionInText } from "./calculators/caretLeftOffsetCalculator.js"
import CaretBuilder from "./selectionMechanisms/caretBuilder.js"
import CodeChangesHistoryHandler from "./codeChangesHistoryHandler.js"
import TextDataStructure from "../DataStructures/TextDataStructure.js"

export default class CodeWriter {
    /**
     * 
     * @param {TextDataStructure} textDataStructure
     * @param {HTMLElement} contentElement 
     * @param {SearchReplaceHandler} searchReplaceHandler 
     * @param {CaretBuilder} caretBuilder 
     * @param {CodeChangesHistoryHandler} codeChangesHistoryHandler 
     */
    constructor(textDataStructure, contentElement, searchReplaceHandler, caretBuilder, codeChangesHistoryHandler) {
        this.textDataStructure = textDataStructure
        this.contentElement = contentElement
        this.searchReplaceHandler = searchReplaceHandler
        this.caret = document.getElementById('caret')
        this.caretBuilder = caretBuilder
        this.codeChangesHistoryHandler = codeChangesHistoryHandler
    }

    /**
     * @param {{text: String, starting: Number, ending: Number}} selectedText
     */
    removeText(selectedText) {
        this.codeChangesHistoryHandler.updateFirstPositionOfCaret()
        if (selectedText != null) {
            this._replaceTextBetweenIndexes(selectedText, "")
        }
        else {
            let indexInText = findCaretCurrentPositionInText(this.caret, this.textToWorkWith, this.contentElement)
            let newIndexForCaret = indexInText
            const textBefore = this.textToWorkWith.substring(0, indexInText - 1)
            const textAfter = this.textToWorkWith.substring(indexInText, this.textToWorkWith.length)
            newIndexForCaret = indexInText - 1
            this.textToWorkWith = `${textBefore}${textAfter}`
            this.searchReplaceHandler.updateText(this.textToWorkWith)
            this._moveCaretOneIndexFurther(newIndexForCaret)
        }
        this.codeChangesHistoryHandler.insertChange(this.textToWorkWith)
    }

    /**
     * 
     * @param {String} textToInsert 
     * @param {{text: String, starting: Number, ending: Number}} selectedText
     */
    insertText(textToInsert, selectedText) {
        // this.codeChangesHistoryHandler.updateFirstPositionOfCaret()
        // if (selectedText != null) {
        //     this._replaceTextBetweenIndexes(selectedText, textToInsert)
        // }
        // else {
        //     const indexInText = findCaretCurrentPositionInText(this.caret, this.textToWorkWith, this.contentElement)
        //     const textBefore = this.textToWorkWith.substring(0, indexInText)
        //     const textAfter = this.textToWorkWith.substring(indexInText, this.textToWorkWith.length)
        //     const newIndexForCaret = indexInText + textToInsert.length
        //     this.textToWorkWith = `${textBefore}${textToInsert}${textAfter}`
        //     this.searchReplaceHandler.updateText(this.textToWorkWith)
        //     this._moveCaretOneIndexFurther(newIndexForCaret)
        // }
        // this.codeChangesHistoryHandler.insertChange(this.textToWorkWith)
        const indexInText = findCaretCurrentPositionInText(this.caret, this.textToWorkWith, this.contentElement)
    }

    /**
     * 
     * @param {{text: String, starting: Number, ending: Number}} selectedText
     */
    _replaceTextBetweenIndexes(selectedText, textToReplaceWith) {
        const textBefore = this.textToWorkWith.substring(0, selectedText.starting)
        const textAfter = this.textToWorkWith.substring(selectedText.ending, this.textToWorkWith.length)
        this.textToWorkWith = `${textBefore}${textToReplaceWith}${textAfter}`
        const newIndexForCaret = selectedText.starting + textToReplaceWith.length
        this.searchReplaceHandler.updateText(this.textToWorkWith)
        this._moveCaretOneIndexFurther(newIndexForCaret)
    }

    /**
     * 
     * @param {Number} newIndexForCaret 
     */
    _moveCaretOneIndexFurther(newIndexForCaret) {
        const text = this.textToWorkWith.substring(0, newIndexForCaret)
        const lines = text.split('\n')
        this.caretBuilder.rebuildCaretForInsertingText(lines, this.contentElement)
        const marker = document.getElementById('marker')
        if (marker) marker.remove()
    }

    /**
     * 
     * @param {{text: String, starting: Number, ending: Number}} selectedText
     */
    removeTextOnCtrlX(selectedText) {
        this.codeChangesHistoryHandler.updateFirstPositionOfCaret()
        if (selectedText) {
            navigator.clipboard.writeText(selectedText.text)
            this._replaceTextBetweenIndexes(selectedText, "")
        }
        else {
            const topOffset = this.caret.offsetTop
            const lineId = Math.round(topOffset / 28.8)
            const lines = this.textToWorkWith.split('\n')
            const textToCopy = lines[lineId]
            navigator.clipboard.writeText(textToCopy)
            lines.splice(lineId, 1)
            const newText = lines.join('\n')
            this.textToWorkWith = newText
            this.searchReplaceHandler.updateText(newText)
        }
        this.codeChangesHistoryHandler.insertChange(this.textToWorkWith)
    }
}