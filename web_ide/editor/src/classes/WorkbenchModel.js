import { Workbench } from "./Workbench.js";
import { openEditor, openNewSplit } from "../components/workbenchContainer.js";
import ProjectFile from "./projectFile.js";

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
        const split = this.workbench.openNewSplit(projectFile)
        console.log(split)
        openNewSplit(this.element)
    }
}