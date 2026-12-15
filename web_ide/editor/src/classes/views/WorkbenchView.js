import { Splits } from "../../DataStructures/SplitsStructure.js"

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
     * @param {*} projectFile 
     */
    openFile(projectFile) {
        console.log(this.splits.size)
        if (this.isEmpty()) {
            this._openSplit(projectFile)
        }
        else {
            console.log("A split exists")
        }
    }

    /**
     * 
     * @param {*} projectFile 
     */
    _openSplit(projectFile) {
        this.activeSplit = this.splits.open(projectFile)
        console.log(this.splits)
    }
}