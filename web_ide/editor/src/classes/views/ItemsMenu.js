import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"
import ProjectFile from "../projectFile.js"

export class ItemsMenuView {
    constructor() {
        this.element = null // should be the menu for items.
        this.activeHeader = null // The header which corresponds to the text presented on the screen
        this.items = new OpenedFilesStructure()
        this.views = null // Here is the big question
        // should views be just integrated into the OpenedFilesStructure
    }


    /**
     * @param {ProjectFile} projectFile
     */
    addFile(projectFile) {
        this.activeHeader = this.items.addFile(projectFile)
    }
}