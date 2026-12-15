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
    * @returns {{ splits: [SplitterModel], split: SplitView }}
    */
    openNewSplit(projectFile) {
        if (this.splits.size > 0) {
            console.log("HERE")
            this.activeSplit.openFile(projectFile)
            return { splits: null, split: this.activeSplit.splitView }
        }
        this.id = createUniqueID()
        this.activeSplit = new SplitterModel(this.id)
        this.activeSplit.parrent = this
        this.splits.set(this.id, this.activeSplit)
        const backgroundColor = this.splits.size % 2 ? "red" : "blue"
        const splitView = this.activeSplit.openSplitter(projectFile, backgroundColor, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        return { splits: this.splits, split: splitView }
    }

    updateProportions() {
        this.splits.forEach((split) => {
            split.splitView.activeItem.codePanel.codePanelObserver.currentFile.codePanelScrollerLoader.updateProportions(this.id)
            split.splitView.activeItem.codePanel.codePanelObserver.currentFile.editor.textHighlighter.mousePositionDefiner.updateProportions(this.id)
        })
    }

    /**
     * 
     * @param {String} id 
     */
    closeSplit(id) {
        this.splits.delete(id)
    }

}