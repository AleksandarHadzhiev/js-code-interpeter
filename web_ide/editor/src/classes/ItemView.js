import { CodeEditor } from "./codeEditor.js"
import CodeLoader from "./codeLoader.js"
import CodePanel from "./codePanel.js"
import ProjectFile from "./projectFile.js"
import { ItemHeader } from "./views/ItemHeader.js"

export class ItemView {
    /**
     * 
     * @param {Number} id 
     */
    constructor(id, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver) {
        this._element = null
        this._editor = null
        this.id = id
        this.defaultSidebarPanelWidth = defaultSidebarPanelWidth
        this.resizeDraggerOberver = resizeDraggerOberver
        this.screenResizerObserver = screenResizerObserver
        this._file = null
        this._header = null
        this._close = null
    }

    /** 
     * @param {CodeEditor} editor
     */
    set editor(editor) {
        this._editor = editor
    }

    /**
     * @param {ProjectFile} projectFile
     */
    set file(projectFile) {
        this._file = projectFile
    }

    /**
     * @param {HTMLElement} element
     */
    set element(element) {
        this._element = element
        this.codePanel = new CodePanel(this.id, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        this.codePanel.updateForFile(this._file, this._editor.textStructure)
        const file = this.codePanel.codePanelObserver.currentFile
        this._editor.file = file
        this._header = new ItemHeader(this.id, this._file.name, this.closeItem)
    }

    closeItem() {
        console.log("TO BE IMPLEMENTED")
        const isClosed = this._close()
        if (!isClosed) {
            this._element.remove()
            return false
        }
        return true
    }

    /**
     * @param {Function} close
     */
    set closeSplitter(close) {
        this._close = close
    }
}