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
     * @param {String} backgroundColor 
     */
    openSplitter(projectFile, backgroundColor) {
        if (!this.splitter) {
            this.splitView = new SplitView(backgroundColor)
            this.splitter = new Splitter()
        }
        this.splitter.focusEditor(projectFile)
        return this.splitView
    }

    /**
     * 
     * @param {Number} width 
     */
    _temp(width) {
        this.splitView.setWidthInPercentage(width)
    }
}
