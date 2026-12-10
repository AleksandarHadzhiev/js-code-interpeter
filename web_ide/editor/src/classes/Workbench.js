import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitterModel } from "./SplitterMode.js";
import { SplitView } from "./SplitView.js";

export class Workbench {
    constructor() {
        this.name = "WORKBENCH"
        this.splits = [new SplitterModel()]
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
            const editor = split.openSplitter(projectFile)
            if (editor) this.activeView = editor
        })
        return this.activeView
    }

    /**
    * 
    * @param {ProjectFile} projectFile 
    * @returns {SplitView}
    */
    openNewSplit(projectFile) {
        const split = new SplitterModel()
        this.splits.push(split)
        console.log(this.splits)
        const backgroundColor = this.splits.length % 2 ? "red" : "blue"
        this.activeSplit = split.openSplitter(projectFile, backgroundColor)
        return this.activeSplit
    }

}