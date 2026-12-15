import ProjectFile from "./projectFile.js"
import { Splitter } from "./Splitter.js"
import { SplitView } from "./SplitView.js"

export class SplitterModel {
    /**
     * @param {String} id
     */
    constructor(id) {
        this.splitView = null
        this.splitter = null
        this.id = id
        this.parrent = null
        this.files = new Map()
    }

    /**
     * @param {ProjectFile} projectFile
     * @param {String} backgroundColor 
     */
    openSplitter(projectFile, backgroundColor, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver) {
        if (!this.splitter) {
            this.splitView = new SplitView(backgroundColor, this.id, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver)
            this.splitter = new Splitter()
        }
        const contentToLoad = this.splitter.focusEditor(projectFile, this.editorID)
        this.splitView.passContent(contentToLoad, projectFile)
        this.splitView.parent = this
        this.files.set(projectFile.name, projectFile)
        return this.splitView
    }

    /**
     * 
     * @param {Number} width 
     */
    updateWidth(width) {
        this.splitView.setWidthInPercentage(width)
    }

    /**
     * 
     * @param {String} fileName 
     */
    closeFile(fileName) {
        return this.splitter.getEditorForFile(fileName)
    }

    /**
     * 
     * @param {String} fileName 
     */
    getFile(fileName) {
        return this.files.get(fileName)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    openFile(projectFile) {
        const editor = this.splitter.focusEditor(projectFile, this.id)
        this.splitView.openFile(projectFile, editor)
        this.files.set(projectFile.name, projectFile)
        return this.splitView
    }
}
