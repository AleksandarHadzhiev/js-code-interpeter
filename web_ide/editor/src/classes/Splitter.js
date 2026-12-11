import ProjectFile from "./projectFile.js"
import TextDataStructure from "../DataStructures/TextDataStructure.js"
import { CodeEditor } from "./codeEditor.js"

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
}