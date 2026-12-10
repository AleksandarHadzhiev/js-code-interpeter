import ProjectFile from "./projectFile.js"
import { Splitter } from "./Splitter.js"
import { SplitView } from "./SplitView.js"

export class SplitterModel {
    /**
     * @param {Number} id
     */
    constructor(id) {
        this.splitView = null
        this.splitter = null
        this.id = id
    }

    /**
     * @param {ProjectFile} projectFile
     * @param {String} backgroundColor 
     */
    openSplitter(projectFile, backgroundColor) {
        if (!this.splitter) {
            this.splitView = new SplitView(backgroundColor, this.id)
            this.splitter = new Splitter()
        }
        const contentToLoad = this.splitter.focusEditor(projectFile)
        console.log(contentToLoad)
        this.splitView.passContent(contentToLoad)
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
