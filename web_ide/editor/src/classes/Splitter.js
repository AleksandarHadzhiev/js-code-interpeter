import ProjectFile from "./projectFile.js"
import { CodeEditor } from "./codeEditor.js"
import OepenedFile from "./openedFile.js"
import CodePanel from "./codePanel.js"

export class Splitter {

    constructor() {
        this.editors = new Map()
        this.currentEditor = null
    }

    /**
     * 
     * @param {ProjectFile} projectFile
     * @param {Number} id  
     * @returns {CodeEditor}
     */
    focusEditor(projectFile, id) {
        if (this.editors.get(projectFile.name) == null) {
            this.currentEditor = new CodeEditor().focusEditor(projectFile, id)
            this.editors.set(projectFile.name, this.currentEditor)
        }
        else {
            this.currentEditor = this.editors.get(projectFile.name)
        }
        return this.currentEditor
    }

    closeEditor(id) {
        this.editors.delete(id)
    }

    /**
     * 
     * @param {String} fileName 
     */
    getEditorForFile(fileName) {
        return this.editors.get(fileName)
    }
}