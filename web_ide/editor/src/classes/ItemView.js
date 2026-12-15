import { CodeEditor } from "./codeEditor.js"
import CodePanel from "./codePanel.js"
import ProjectFile from "./projectFile.js"
import { SplitView } from "./SplitView.js"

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
        this._parent = null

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
    }

    /**
     * @param {SplitView} split
     */
    set parent(split) {
        this._parent = split
    }

    /**
     * 
     * @param {ProjectFile} file 
     * @param {CodeEditor} editor 
     */
    close(file, editor) {
        const splitterIsClosed = this._parent.close(this.id)
        if (!splitterIsClosed) this._element.remove()
        else {
            // reload for new text
            this.codePanel.updateForFile(file, editor.textStructure)
            const _file = this.codePanel.codePanelObserver.currentFile
            this._editor.file = _file
        }
    }
}