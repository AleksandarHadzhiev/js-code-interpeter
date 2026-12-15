import { CodeEditor } from "./codeEditor.js"
import { ItemView } from "./ItemView.js"
import ProjectFile from "./projectFile.js"
import { ItemHeader } from "./views/ItemHeader.js"

export class SplitView {
    /**
     * 
     * @param {String} backgroundColor 
     * @param {String} id
     */
    constructor(
        backgroundColor, id,
        defaultSidebarPanelWidth,
        resizeDraggerOberver,
        screenResizerObserver
    ) {
        // What should the view do??
        // 1. It should get the sizes which the split can take.
        // 2. It should update the sizes to the element its related to.
        this.defaultSidebarPanelWidth = defaultSidebarPanelWidth
        this.resizeDraggerOberver = resizeDraggerOberver
        this.screenResizerObserver = screenResizerObserver
        this._heightInPercentage = 100
        this.widthInPercentage = 100
        this.backgroundColor = backgroundColor
        this._element = null
        this.items = []
        this.headers = new Map()
        this.activeItem = new ItemView(id, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver)
        this.id = id
        this.parent = null
    }

    /**
     * @param {HTMLElement} element 
     */
    set element(element) {
        this._element = element
        this._updateStyle()
        this.activeItem.element = element
        this.activeItem.parent = this
        this.items.push(this.activeItem)
        this.activeHeader = new ItemHeader(this.id, this.activeItem._file.name, this)
        this.headers.set(this.activeHeader.headerId, this.activeHeader)
    }

    get element() { return this._element }

    /** 
     * @param {Number} width 
     */
    setWidthInPercentage(width) {
        this.widthInPercentage = width
        if (this._element)
            this._updateStyle()
    }

    _updateStyle() {
        this._element.style = `
            width: ${this.widthInPercentage}%; 
            height: ${this._heightInPercentage}%; 
            border: white 2px solid;
            background-color: ${this.backgroundColor};
            `
    }

    /**
     * 
     * @param {CodeEditor} editor 
     * @param {ProjectFile} projectFIle 
     */
    passContent(editor, projectFIle) {
        this.activeItem.editor = editor
        this.activeItem.file = projectFIle

    }

    /**
     * @param {String} id
     * @returns {Boolean}
     */
    close(id) {
        this.parent.close()
        if (this._isOnlyOneItemInSplitter()) {
            this._closeSplitter()
        }
        else {
            this.activeItem.close(id)
        }
    }

    _isOnlyOneItemInSplitter() {
        return this.items.length === 1
    }

    _closeSplitter() {
        this._element.remove() // For now - needs to be further connected with SplitterMode for full closing
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @param {CodeEditor} editor 
     */
    openFile(projectFile, editor) {
        this.activeItem = new ItemView(
            this.id,
            this.defaultSidebarPanelWidth,
            this.resizeDraggerOberver,
            this.screenResizerObserver
        )
        this.activeItem.editor = editor
        this.activeItem.file = projectFile
        this.activeItem.parent = this
        this.activeItem.element = this._element
        this.items.push(this.activeItem)
    }

    openHeader() {
        const header = new ItemHeader(this.id, this.activeItem._file.name, this)
        header.activate()
        this.activeHeader = header
        this.headers.set(this.activeHeader.headerId, this.activeHeader)
    }
}