import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitView } from "./SplitView.js";

export class Workbench {
    constructor() {
        this.name = "WORKBENCH"
        this.splits = [new SplitView()]
        this.activeSplit = this.splits[0]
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

    /**
    * 
    * @param {ProjectFile} projectFile 
    */
    openNewSplit(projectFile) {
        const split = new SplitView()
        this.splits.push(split)
        this.activeSplit = split
        return this.activeSplit
    }

}