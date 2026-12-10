import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitView } from "./SplitView.js";

export class Workbench {
    constructor() {
        this.name = "WORKBENCH"
        this.splits = [new SplitView()]
        this.activeView = null
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @returns {TextDataStructure}
     */
    openEditor(projectFile) {
        return this._checkForEditorInSplits(projectFile)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @returns {TextDataStructure}
     */
    _checkForEditorInSplits(projectFile) {
        this.splits.forEach((split) => {
            const editor = split.focusEditor(projectFile)
            if (editor) this.activeView = editor
        })
        return this.activeView
    }

}