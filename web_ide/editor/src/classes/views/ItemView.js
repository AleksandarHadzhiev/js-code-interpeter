import ProjectFile from "../projectFile.js";
import { CodeEditor } from "../codeEditor.js";
import CodePanel from "../codePanel.js";
import { checkIfThereIsMarker } from "../../functions/textOperations.js";

export class ItemView {
    /**
     * 
     * @param {String} id 
     */
    constructor(id) {
        this.id = id
        this.element = document.getElementById(`content-${id}`)
        this.editors = new Map()
        this.currentEditor = null
        this.panel = new CodePanel(this.id, 75)
        const writer = document.getElementById('writer')

        writer.addEventListener('input', (e) => {
            if (this.currentEditor.triggeredId !== this.id) return
            if (e.data !== null) {
                this.currentEditor.insertText(e)
            }
        })


        writer.addEventListener('keydown', (e) => {
            if (this.currentEditor.triggeredId !== this.id) return
            if (e.key.toLowerCase() === "enter") {
                this.currentEditor.pressEnter()
            }
            else if (e.key.toLowerCase() === "backspace") {
                this.currentEditor.removeText()
            }
            else {
                const caret = document.getElementById(`caret-${this.id}`)
                if (caret && e.key.toLowerCase().includes("arrow")) {
                    this.currentEditor.moveCaret(e, caret)
                }
            }
        })

        writer.addEventListener('app:focus', (event) => {
            this.currentEditor.setIsInUse(event)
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
     */
    load(projectFile) {
        let editor = this.editors.get(projectFile.name)
        if (editor !== undefined) console.log(editor.textStructure)
        if (editor === undefined) {
            const editor = new CodeEditor(this.element).focusEditor(projectFile, this.id)
            editor.fileName
            this.currentEditor = editor
            this.editors.set(projectFile.name, editor)
            this.panel.updateForFile(projectFile, this.currentEditor.textStructure)
            const file = this.panel.codePanelObserver.currentFile
            this.currentEditor.file = file
        }
        else if (!this._isCurrentEditor(projectFile.name)) {
            this.currentEditor = editor
            this.panel.updateForFile(projectFile, this.currentEditor.textStructure)
            const file = this.panel.codePanelObserver.currentFile
            this.currentEditor.file = file
        }
        // There is the case where it might be the already opened editor
        // In this case which is basically the else we don't want to do anything.
        // thats why its empty
    }

    /**
     * 
     * @param {String} fileName
     * @returns {Boolean} 
     */
    _isCurrentEditor(fileName) {
        return this.currentEditor !== null && this.currentEditor.fileName === fileName
    }

    /**
     * 
     * @param {ProjectFile} closed 
     * @param {ProjectFile} opened 
     */
    closeEditor(closed, opened) {
        if (closed)
            this.editors.delete(closed.name)
        if (opened) {
            this.currentEditor = this.editors.get(opened.name)
            this.panel.updateForFile(opened, this.currentEditor.textStructure)
        }
    }
}