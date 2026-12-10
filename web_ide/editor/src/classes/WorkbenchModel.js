import { Workbench } from "./Workbench.js";
import { openEditor, openNewSplit } from "../components/workbenchContainer.js";
import ProjectFile from "./projectFile.js";
import { SplitterModel } from "./SplitterMode.js";

export class WorkbenchModel {
    constructor() {
        this.workbench = new Workbench()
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
        console.log(splits)
        openNewSplit(this.element, split)
    }

    /**
     * 
     * @param {[SplitterModel]} splits 
     */
    _resizeSplits(splits) {

        const widthInPercentage = 100 / splits.length
        splits.forEach((split) => {
            console.log(split)
            split._temp(widthInPercentage)
        })
    }
}