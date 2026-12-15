import { Workbench } from "./Workbench.js";
import { openNewSplit } from "../components/workbenchContainer.js";
import { buildHeader } from "../components/fileHeader.js";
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
    openSplit(projectFile) {
        const { splits, split } = this.workbench.openNewSplit(projectFile)
        if (splits) {
            this._resizeSplits(splits)
            openNewSplit(this.element, split)
            this.workbench.updateProportions()
        }
        else {
            buildHeader(`${split.id}-${projectFile.name}`, split.element.children[0])
            split.openHeader()
        }
    }

    /**
     * 
     * @param {[SplitterModel]} splits 
     */
    _resizeSplits(splits) {

        const widthInPercentage = 100 / splits.length
        splits.forEach((split) => {
            split.updateWidth(widthInPercentage)
        })
    }

    updateProportions() {
        this.workbench.updateProportions()
    }
}