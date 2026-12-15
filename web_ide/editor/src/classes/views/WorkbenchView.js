import { Splits } from "../../DataStructures/SplitsStructure.js"

export class WorkbenchView {
    constructor() {
        this.element = document.getElementById('workbench')
        // New structure or some sort of list - I need to be able to move the splits around
        this.splits = new Splits() // A list/sequence of created splits
    }

    isEmpty() {
        return this.splits.size > 0
    }
}