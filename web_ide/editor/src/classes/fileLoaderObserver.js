import CodePanel from "./codePanel.js";
import ProjectFile from "./projectFile.js";
import { WorkbenchModel } from "./WorkbenchModel.js";

export default class FileLoaderObserver {
    /**
     * 
     * @param {WorkbenchModel} workbench 
     */
    constructor(workbench) {
        // this.codePanel = codePanel
        this.workbench = workbench
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    updateCodePanelOnLoadingNewFile(projectFile) {
        // this.codePanel.updateForFile(projectFile)
        this.workbench.openEditor(projectFile)
    }
} 