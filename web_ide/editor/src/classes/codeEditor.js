import TextDataStructure from "../DataStructures/TextDataStructure.js";
import ContentPicker from "./contentPicker.js";
import ProjectFile from "./projectFile.js"
import { getPosition } from "../functions/textOperations.js";
import { TextEditsObserver } from "./TextEditsObserver.js";
import { TextSelectionRnage } from "../DataStructures/TextSelection.js";
import calculateWidthForText from "./calculators/widthOfTextCalculator.js";
import { checkIfThereIsMarker } from "../functions/textOperations.js";
import OepenedFile from "./openedFile.js";

export class CodeEditor {
    constructor() {
        this.textStructure = null
        this.longestLine = ""
        this.contentElement = null
        this.id = null
        this.editsObserver = new TextEditsObserver()
        this.editsObserver.setTrigger(this.textStructure)
        this.reload = null
        this.triggeredId = null
        this._file = null
        const writer = document.getElementById('writer')
        writer.addEventListener('input', (e) => {
            if (this.triggeredId !== this.id) return

            this.contentElement = document.getElementById(`content-${this.id}`)
            const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
            const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
            if (e.data !== null) {
                let positionRange = null
                if (start && end && checkIfThereIsMarker(this.id)) {
                    const selectionRange = new TextSelectionRnage(start, end)
                    positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
                }
                else {
                    const position = getPosition(this.textStructure.lines(), this.contentElement, this.id)
                    positionRange = { start: position, end: null }
                }
                const edit = this.editsObserver.notify(e.data, positionRange)
                this._file.reload(edit, this.textStructure)
            }
            if (start) {
                this.editor = this._file.editor
                this.editor.cleanSelectedText()
            }
        })

        writer.addEventListener('keydown', (e) => {
            if (this.triggeredId !== this.id) return

            this.contentElement = document.getElementById(`content-${this.id}`)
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
            if (e.key.toLowerCase() === "enter") {
                const edit = this.editsObserver.notify('\n', positionRange)
                const caretPositionAfterInsert = this.editsObserver.notify('\n', positionRange)
                this._file.reload(edit, this.textStructure, caretPositionAfterInsert)
                this.editor.cleanSelectedText()
            }
            else if (e.key.toLowerCase() === "backspace") {
                const edit = this.editsObserver.notify('backspace', positionRange)
                this._file.reload(edit, this.textStructure)
                this.editor.cleanSelectedText()
            }
            else {
                const caret = document.getElementById(`caret-${this.id}`)
                if (caret && e.key.toLowerCase().includes("arrow")) {
                    this._file.caretMover.moveCaretBasedOnKeybordKey(e, caret)
                    this.editor.cleanSelectedText()
                }
            }
        })

        writer.addEventListener('app:focus', (event) => {
            this.triggeredId = event.detail.id
            this._file.setIsInUse(event.detail.id)
        })

        window.addEventListener('mouseup', (e) => {
            if (checkIfThereIsMarker(this.id)) {
                document.getElementById('writer').focus()
            }
        })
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
}