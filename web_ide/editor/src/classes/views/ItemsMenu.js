import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"
import ProjectFile from "../projectFile.js"

export class ItemsMenuView {
    /**
     * 
     * @param {String} id 
     */
    constructor(id) {
        this.element = null // should be the menu for items.
        this.activeHeader = null // The header which corresponds to the text presented on the screen
        this.items = new OpenedFilesStructure(id)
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