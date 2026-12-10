import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import ContentPicker from "./contentPicker.js";

export class Workbench {
    constructor() {
        this.name = "WORKBENCH"
        this.editors = new Map()
        this.currentEditor = null
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @returns {TextDataStructure}
     */
    openEditor(projectFile) {
        if (this.editors.get(projectFile.name) == null) {
            this.currentEditor = new TextDataStructure(new ContentPicker().pickTextFromFileWithName(projectFile.name))
            this.editors.set(projectFile.name, this.currentEditor)
        }
        else {
            this.currentEditor = this.editors.get(projectFile.name)
        }
        return this.currentEditor
    }

}