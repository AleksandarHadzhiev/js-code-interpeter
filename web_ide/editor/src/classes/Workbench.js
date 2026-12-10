import ProjectFile from "./projectFile.js";

export class Workbench {
    constructor() {
        this.name = "WORKBENCH"
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    openEditor(projectFile) {
        console.log(projectFile)
    }

}