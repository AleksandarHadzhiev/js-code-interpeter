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
        console.log(projectFile)
        console.log(this.activeHeader)
        if (this._isFirstFile())
            this._assignToActiveHeader(projectFile)
        else this._setNewActiveHeader(projectFile)
    }

    _isFirstFile() {
        console.log(!this.activeHeader)
        return !this.activeHeader
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _assignToActiveHeader(projectFile) {
        this.activeHeader = this.items.addFile(projectFile)
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _setNewActiveHeader(projectFile) {
        if (this._isNotActiveHeader(projectFile))
            this.activeHeader.disactivate()
        this.activeHeader = this.items.addFile(projectFile)
        this.activeHeader.activate()
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _isNotActiveHeader(projectFile) {
        return this.activeHeader.headerTitle !== projectFile.name
    }
}