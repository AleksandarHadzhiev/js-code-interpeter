import { OpenedFilesStructure } from "../DataStructures/OpenedFilesStructure.js"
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
        this.headers = new Map()
        this.activeItem = new ItemView(id, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver)
        this.id = id
        this.parent = null
        this.files = new OpenedFilesStructure()
    }

    /**
     * @param {HTMLElement} element 
     */
    set element(element) {
        this._element = element
        this._updateStyle()
        this.activeItem.element = element
        this.activeItem.parent = this
        this.activeHeader = new ItemHeader(this.id, this.activeItem._file.name, this)
        this.headers.set(this.activeHeader.headerId, this.activeHeader)
        this.files.addFile(this.activeItem._file)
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
     * @param {String} file
     * @returns {Boolean}
     */
    close(id, file) {
        if (this._isOnlyOneItemInSplitter()) {
            this._closeSplitter()
        }
        else {
            console.log(this.files)
            const projectFile = this.files.getFile(file)
            const editor = this.parent.closeFile(file)
            this.activeItem.close(projectFile, editor)
        }
    }

    _isOnlyOneItemInSplitter() {
        return this.headers.size === 1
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
        console.log("OPEN FILE")
        this.files.addFile(projectFile)
    }

    openHeader() {
        console.log("OPEN HEADER")
        const header = new ItemHeader(this.id, this.activeItem._file.name, this)
        header.activate()
        this.activeHeader = header
        this.headers.set(this.activeHeader.headerId, this.activeHeader)
        // this.files.addFile(this.activeItem._file)
    }
}