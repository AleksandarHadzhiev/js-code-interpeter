import { Workbench } from "./Workbench.js";
import { openEditor } from "../components/workbenchContainer.js";
import ProjectFile from "./projectFile.js";

export class WorkbenchModel {
    /**
     * 
     * @param {Workbench} workbench 
     */
    constructor(workbench) {
        this.workbench = workbench
        this.element = document.getElementById('workbench')
    }

    /**
     * @param {ProjectFile} projectFile
     */
    openEditor(projectFile) {
        this.workbench.openEditor(projectFile)
        openEditor(this.workbench)
    }
}