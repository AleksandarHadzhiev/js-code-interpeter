import ProjectFile from "./projectFile.js"
import { Splitter } from "./Splitter.js"
import { SplitView } from "./SplitView.js"

export class SplitterModel {
    constructor() {
        this.splitView = null
        this.splitter = null
    }

    /**
     * @param {ProjectFile} projectFile
     */
    openSplitter(projectFile) {
        if (!this.splitter) {
            this.splitView = new SplitView()
            this.splitter = new Splitter()
        }
        this.splitter.focusEditor(projectFile)
        this.splitView.focusEditor(projectFile)
    }
}
