import { buildHeader } from "../../components/fileHeader.js"
import { openNewSplit } from "../../components/workbenchContainer.js"
import { Splits } from "../../DataStructures/SplitsStructure.js"
import { createUniqueID } from "../../functions/uniqueIdBuilder.js"
import ProjectFile from "../projectFile.js"

export class WorkbenchView {
    constructor() {
        this.element = document.getElementById('workbench')
        // New structure or some sort of list - I need to be able to move the splits around
        this.splits = new Splits() // A list/sequence of created splits
        this.activeSplit = null
    }

    isEmpty() {
        return this.splits.size === 0
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    openFile(projectFile) {
        if (this.isEmpty()) this._openSplit(projectFile)
        else this.addFileToSplit(projectFile)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    _openSplit(projectFile) {
        const id = createUniqueID()
        const headersMenu = openNewSplit(this.element, id)
        buildHeader(`${id}-${projectFile.name}`, headersMenu)
        this.activeSplit = this.splits.open(projectFile, id)
    }

    /**
     * The file will be added to the active split - the one which is focused.
     * @param {ProjectFile} projectFile 
     */
    addFileToSplit(projectFile) {
        const headersMenu = document.getElementById(`items-menu-${this.activeSplit.id}`)
        buildHeader(`${this.activeSplit.id}-${projectFile.name}`, headersMenu)
        this.activeSplit.view.addFileToMenu(projectFile)
    }
}