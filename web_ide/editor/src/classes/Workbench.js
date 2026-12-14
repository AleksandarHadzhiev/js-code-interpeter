import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitterModel } from "./SplitterMode.js";
import { SplitView } from "./SplitView.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";

export class Workbench {
    /**
     * 
     * @param {Number} defaultSidebarPanelWidth 
     * @param {ResizeDraggerObserver} resizeDraggerOberver 
     * @param {ScreenResizerObserver} screenResizerObserver 
     */
    constructor(defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver) {
        this.name = "WORKBENCH"
        this.splits = new Map()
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
        const split = new SplitterModel(this.splits.size)
        split.parrent = this
        this.splits.set(this.splits.size, split)
        const backgroundColor = this.splits.size % 2 ? "red" : "blue"
        this.activeSplit = split.openSplitter(projectFile, backgroundColor, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        return { splits: this.splits, split: this.activeSplit }
    }

    updateProportions() {
        this.splits.forEach((split) => {
            split.splitView.activeItem.codePanel.codePanelObserver.currentFile.codePanelScrollerLoader.updateProportions()
            split.splitView.activeItem.codePanel.codePanelObserver.currentFile.editor.textHighlighter.mousePositionDefiner.updateProportions(0)
        })
    }

    /**
     * 
     * @param {Number} id 
     */
    closeSplit(id) {
        this.splits.delete(id)
        console.log(this.splits)
    }

}