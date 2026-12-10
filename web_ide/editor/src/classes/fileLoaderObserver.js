import ProjectFile from "./projectFile.js";
import { WorkbenchModel } from "./WorkbenchModel.js";

export default class FileLoaderObserver {
    /**
     * 
     * @param {WorkbenchModel} workbench 
     */
    constructor(workbench) {
        this.workbench = workbench
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    updateCodePanelOnLoadingNewFile(projectFile) {
        this.workbench.openEditor(projectFile)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    _tempName(projectFile) {
        this.workbench.openSplit(projectFile)
    }
} 