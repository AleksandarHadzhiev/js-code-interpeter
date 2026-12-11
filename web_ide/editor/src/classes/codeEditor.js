import TextDataStructure from "../DataStructures/TextDataStructure.js";
import ContentPicker from "./contentPicker.js";
import ProjectFile from "./projectFile.js"
import { getPosition } from "../functions/textOperations.js";
import { TextEditsObserver } from "./TextEditsObserver.js";
import { TextSelectionRnage } from "../DataStructures/TextSelection.js";
import calculateWidthForText from "./calculators/widthOfTextCalculator.js";
import { checkIfThereIsMarker } from "../functions/textOperations.js";
import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js";

export class CodeEditor {
    constructor() {
        // what do you need for you to make sense, you need to take the responsibilities of the OpenedFile
        this.textStructure = null
        this.longestLine = ""
        this.contentElement = null
        this.id = null
        this.editsObserver = new TextEditsObserver()
        this.editsObserver.setTrigger(this.textStructure)
        this.reload = null
        this.triggeredId = null
        const writer = document.getElementById('writer')

        // writer.addEventListener('app:focus', (event) => {
        //     this.triggeredId = event.detail.id
        // })

        // writer.addEventListener('input', (e) => {
        //     console.log("HMM")
        //     if (this.triggeredId !== this.id) return
        //     if (this.contentElement == null) this.contentElement = document.getElementById(`content-${this.id}`)
        //     // const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
        //     // const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
        //     if (e.data !== null) {
        //         let positionRange = null
        //         // if (start && end && checkIfThereIsMarker()) {
        //         //     const selectionRange = new TextSelectionRnage(start, end)
        //         //     positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
        //         // }
        //         // else {
        //         //     const position = getPosition(this.textStructure.lines())
        //         //     positionRange = { start: position, end: null }
        //         // }
        //         const position = getPosition(this.textStructure.lines(), this.contentElement)
        //         positionRange = { start: position, end: null }
        //         const edit = this.editsObserver.notify(e.data, positionRange)
        //         console.log(edit)
        //         const leftOffset = calculateWidthForText(this.contentElement, edit.text)
        //         this._repositionCarot(edit, leftOffset)
        //         this.reload()
        //     }
        //     // if (start) {
        //     //     clearMarker()
        //     // }
        // })

        // writer.addEventListener('keydown', (e) => {

        //     if (this.triggeredId !== this.id) return
        //     if (this.contentElement == null) this.contentElement = document.getElementById(`content-${this.id}`)

        //     // const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
        //     // const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
        //     let positionRange = null
        //     // if (start && end && checkIfThereIsMarker()) {
        //     //     const selectionRange = new TextSelectionRnage(start, end)
        //     //     positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
        //     // }
        //     // else {
        //     //     const position = getPosition(this.textStructure.lines())
        //     //     positionRange = { start: position, end: null }
        //     // }
        //     const position = getPosition(this.textStructure.lines(), this.contentElement)
        //     positionRange = { start: position, end: null }
        //     if (e.key.toLowerCase() === "enter") {
        //         const edit = this.editsObserver.notify('\n', positionRange)
        //         // const caretPositionAfterInsert = this.editsObserver.notify('\n', positionRange)
        //         // const leftOffset = calculateWidthForText(this.contentElement, edit)
        //         this._repositionCarot(edit, 0)
        //         this.reload()
        //     }
        //     else if (e.key.toLowerCase() === "backspace") {
        //         const edit = this.editsObserver.notify('backspace', positionRange)
        //         const leftOffset = calculateWidthForText(this.contentElement, edit.text)
        //         this._repositionCarot(edit, leftOffset)
        //         this.reload()
        //         // clearMarker()
        //     }
        // })

        window.addEventListener('mouseup', (e) => {
            if (checkIfThereIsMarker()) {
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
        if (this.textStructure == null) {
            this.textStructure = new TextDataStructure(new ContentPicker().pickTextFromFileWithName(projectFile.name))
            this.longestLine = projectFile.longestLine
        }
        this.id = id
        this.editsObserver.setTrigger(this.textStructure)
        return this
    }

    /**
     * 
     * @param {{line: Number; text: String;}} edit 
     * @param {Number} leftOffset 
     */
    _repositionCarot(edit, leftOffset) {
        const caret = document.getElementById('caret')
        const topOffset = calculateTopOffset(edit.line)
        caret.style = `top: ${topOffset}px; left: ${leftOffset}px;`
    }


    /**
     * @param {Function} reload
     */
    setReload(reload) {
        console.log("reload")
        this.reload = reload
    }

}