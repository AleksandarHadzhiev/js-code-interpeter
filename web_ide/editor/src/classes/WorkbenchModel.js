import { Workbench } from "./Workbench.js";
import { openEditor } from "../components/workbenchContainer.js";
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
        const editor = this.workbench.openEditor(projectFile)
        console.log(editor)
        openEditor(this.element)
    }

    /**
     * @param {ProjectFile} projectFile
     */
    openSplit(projectFile) {
        // const editor = this.workbench.openEditor(projectFile)
        // console.log(editor)
        // openEditor(this.element)
        console.log(projectFile)
    }
}