import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitterModel } from "./SplitterMode.js";
import { SplitView } from "./SplitView.js";

export class Workbench {
    constructor(defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver) {
        this.name = "WORKBENCH"
        this.splits = []
        this.activeSplit = null
        this.activeView = null
        this.defaultSidebarPanelWidth = defaultSidebarPanelWidth
        this.resizeDraggerOberver = resizeDraggerOberver
        this.screenResizerObserver = screenResizerObserver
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
    * @returns {{ splits: [SplitterModel], split: SplitView }}
    */
    openNewSplit(projectFile) {
        const split = new SplitterModel(this.splits.length)
        this.splits.push(split)
        const backgroundColor = this.splits.length % 2 ? "red" : "blue"
        this.activeSplit = split.openSplitter(projectFile, backgroundColor, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        return { splits: this.splits, split: this.activeSplit }
    }

    updateProportions() {
        this.splits.forEach((split) => {
            split.splitView.activeItem.codePanel.codePanelObserver.currentFile.codePanelScrollerLoader.updateProportions()
        })
    }

}