import TextDataStructure from "../DataStructures/TextDataStructure.js";
import ContentPicker from "./contentPicker.js";
import ProjectFile from "./projectFile.js"



export class CodeEditor {
    constructor() {
        // what do you need for you to make sense, you need to take the responsibilities of the OpenedFile
        this.data = null
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @returns 
     */
    focusEditor(projectFile) {
        if (this.data == null)
            this.data = new TextDataStructure(new ContentPicker().pickTextFromFileWithName(projectFile.name))
        return this.data
    }

}