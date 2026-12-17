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
}