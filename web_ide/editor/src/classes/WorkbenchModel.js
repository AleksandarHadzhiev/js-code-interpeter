import { Workbench } from "./Workbench.js";
import { openEditor, openNewSplit } from "../components/workbenchContainer.js";
import ProjectFile from "./projectFile.js";
import { SplitterModel } from "./SplitterMode.js";

export class WorkbenchModel {
    constructor(defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver) {
        this.workbench = new Workbench(defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver)
        this.element = document.getElementById('workbench')
    }

    /**
     * @param {ProjectFile} projectFile
     */
    openEditor(projectFile) {
        // const editor = this.workbench.openEditor(projectFile)
        // console.log(editor)
        // openNewSplit(this.element)
        // // openEditor(this.element)
    }

    /**
     * @param {ProjectFile} projectFile
     */
    openSplit(projectFile) {
        const { splits, split } = this.workbench.openNewSplit(projectFile)
        this._resizeSplits(splits)
        openNewSplit(this.element, split)
        this.workbench.updateProportions()
    }

    /**
     * 
     * @param {[SplitterModel]} splits 
     */
    _resizeSplits(splits) {

        const widthInPercentage = 100 / splits.length
        splits.forEach((split) => {
            split._temp(widthInPercentage)
        })
    }

    updateProportions() {
        console.log('SHOULD BE TRIGGERED')
        this.workbench.updateProportions()
    }
}