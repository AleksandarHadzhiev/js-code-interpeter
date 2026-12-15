import ProjectFile from "../projectFile.js"
import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"

export class SplitView {
    constructor() {
        this.element = null // should be the split element
        this.itemsMenu = new OpenedFilesStructure() // this should be a reference to the items menu
        this.editorView = null // this should be reverence to the ItemView  - maybe give it a better name...

    }

    /**
     * @param {ProjectFile} projectFile
     */
    addFileToMenu(proectFile) {
        this.itemsMenu.addFile(proectFile)
        console.log(this.itemsMenu)
    }
}