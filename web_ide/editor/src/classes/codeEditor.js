import TextDataStructure from "../DataStructures/TextDataStructure.js";
import ContentPicker from "./contentPicker.js";
import ProjectFile from "./projectFile.js"
import { getPosition } from "../functions/textOperations.js";
import { TextEditsObserver } from "./TextEditsObserver.js";
import { TextSelectionRnage } from "../DataStructures/TextSelection.js";
import { checkIfThereIsMarker } from "../functions/textOperations.js";
import OepenedFile from "./openedFile.js";
import { TextPositionRange } from "../DataStructures/TextPosition.js";

export class CodeEditor {
    /**
     * 
     * @param {HTMLElement} contentElement 
     */
    constructor(contentElement) {
        this.textStructure = null
        this.longestLine = ""
        this.contentElement = contentElement
        this.id = null
        this.editsObserver = new TextEditsObserver()
        this.editsObserver.setTrigger(this.textStructure)
        this.reload = null
        this.triggeredId = null
        this._file = null
    }

    /**
     * 
     * @param {ProjectFile} projectFile
     * @param {Number} id  
     * @returns {CodeEditor}
     */
    focusEditor(projectFile, id) {
        this.fileName = projectFile.name
        if (this.textStructure == null) {
            this.textStructure = new TextDataStructure(new ContentPicker().pickTextFromFileWithName(projectFile.name))
            this.longestLine = projectFile.longestLine
        }
        this.id = id
        this.editsObserver.setTrigger(this.textStructure)
        return this
    }

    /**
     * @param {OepenedFile} file 
     */
    set file(file) {
        this._file = file
        this.editor = file.editor
    }

    /**
     * 
     * @returns {TextPositionRange}
     */
    _getPosition() {
        const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
        const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
        let positionRange = null
        if (start && end && checkIfThereIsMarker(this.id)) {
            const selectionRange = new TextSelectionRnage(start, end)
            positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
        }
        else {
            const position = getPosition(this.textStructure.lines(), this.contentElement, this.id)
            positionRange = { start: position, end: null }
        }
        return positionRange
    }

    /**
     * 
     * @param {MouseEvent} e 
     * @param {HTMLElement} caret 
     */
    moveCaret(e, caret) {
        this._file.caretMover.moveCaretBasedOnKeybordKey(e, caret)
        this.editor.cleanSelectedText()
    }

    /**
     * 
     * @param {Event} event 
     */
    setIsInUse(event) {
        this.triggeredId = event.detail.id
        this._file.setIsInUse(event.detail.id)
    }

    removeText() {
        const positionRange = this._getPosition()
        const edit = this.editsObserver.notify('backspace', positionRange)
        this._file.reload(edit, this.textStructure)
        this.editor.cleanSelectedText()
    }

    pressEnter() {
        const positionRange = this._getPosition()
        const caretPositionAfterInsert = this.editsObserver.notify('\n', positionRange)
        this._file.reload(caretPositionAfterInsert, this.textStructure)
        this.editor.cleanSelectedText()
    }

    /**
     * 
     * @param {Event} e 
     */
    insertText(e) {
        const positionRange = this._getPosition()
        const edit = this.editsObserver.notify(e.data, positionRange)
        this._file.reload(edit, this.textStructure)
        const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
        if (start) {
            this.editor = this._file.editor
            this.editor.cleanSelectedText()
        }
    }
}