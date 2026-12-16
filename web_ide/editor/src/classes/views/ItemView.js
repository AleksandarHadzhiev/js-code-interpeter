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
        this.editor = new CodeEditor()
        this.panel = new CodePanel(this.id, 75)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    load(projectFile) {
        // It returns the editor so that it is refreshed with the right data structure
        this.editor = this.editor.focusEditor(projectFile, this.id)
        this.panel.updateForFile(projectFile, this.editor.textStructure)
    }
}