import ProjectFile from "../projectFile.js";
import { CodeEditor } from "../codeEditor.js";
import CodePanel from "../codePanel.js";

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
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    load(projectFile) {
        let editor = this.editors.get(projectFile)
        if (editor === undefined) this.currentEditor = new CodeEditor().focusEditor(projectFile, this.id)
        else if (projectFile.name === editor.fileName) return
        else this.currentEditor = editor
        this.panel.updateForFile(projectFile, this.currentEditor.textStructure)
    }
}