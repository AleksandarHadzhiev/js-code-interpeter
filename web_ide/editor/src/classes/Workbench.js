import ProjectFile from "./projectFile.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { SplitterModel } from "./SplitterMode.js";
import { SplitView } from "./SplitView.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import { createUniqueID } from "../functions/uniqueIdBuilder.js";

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
        this.splitterID = createUniqueID()
        const editorId = `${this.splitterID}-${projectFile.name}`
        const split = new SplitterModel(this.splitterID, editorId)
        split.parrent = this
        this.splits.set(this.splitterID, split)
        const backgroundColor = this.splits.size % 2 ? "red" : "blue"
        this.activeSplit = split.openSplitter(projectFile, backgroundColor, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        return { splits: this.splits, split: this.activeSplit }
    }

    updateProportions() {
        console.log('Here')
        this.splits.forEach((split) => {
            console.log(split)
            console.log(split.splitView.activeItem)
            // split.splitView.activeItem.codePanel.codePanelObserver.currentFile.codePanelScrollerLoader.updateProportions(this.splitterID)
            // split.splitView.activeItem.codePanel.codePanelObserver.currentFile.editor.textHighlighter.mousePositionDefiner.updateProportions(this.splitterID)
        })
    }

    /**
     * 
     * @param {String} splitId 
     * @param {String} editorId 
     */
    closeSplit(splitId, editorId) {
        this.splits.delete(splitId)
        this.screenResizerObserver.clear(editorId)
        this.resizeDraggerOberver.clear(editorId)
    }

}