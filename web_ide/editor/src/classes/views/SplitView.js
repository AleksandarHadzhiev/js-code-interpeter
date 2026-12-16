import ProjectFile from "../projectFile.js"
import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"
import { ItemsMenuView } from "./ItemsMenu.js"

export class SplitView {
    /**
     * 
     * @param {String} id 
     * @param {Function} closeSplit 
     */
    constructor(id, closeSplit) {
        this.element = document.getElementById(`split-${id}`)
        this.itemsMenu = new ItemsMenuView(id, (() => {
            closeSplit()
            this.element.remove()
        })) // this should be a reference to the items menu
        this.editorView = null // this should be reverence to the ItemView  - maybe give it a better name...

    }

    /**
     * @param {ProjectFile} projectFile
     */
    addFileToMenu(projectFile) {
        this.itemsMenu.addFile(projectFile)
    }
}