import { CodeEditor } from "./codeEditor.js"
import { ItemView } from "./ItemView.js"
import ProjectFile from "./projectFile.js"

export class SplitView {
    /**
     * 
     * @param {String} backgroundColor 
     * @param {String} splitViewID 
     * @param {String} editorID
     */
    constructor(
        backgroundColor, splitViewID, editorID,
        defaultSidebarPanelWidth,
        resizeDraggerOberver,
        screenResizerObserver
    ) {
        // What should the view do??
        // 1. It should get the sizes which the split can take.
        // 2. It should update the sizes to the element its related to.
        this._heightInPercentage = 100
        this.widthInPercentage = 100
        this.backgroundColor = backgroundColor
        this._element = null
        this.items = []
        this.activeItem = new ItemView(editorID, defaultSidebarPanelWidth, resizeDraggerOberver, screenResizerObserver)
        this.splitViewID = splitViewID
        this.editorID = editorID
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

    closeSplitter() {
        this.parent.close()
        if (this._isOnlyOneItemInSplitter()) {
            this._closeSplitter()
            return true
        }
        return false
    }

    _isOnlyOneItemInSplitter() {
        return this.items.length === 1
    }

    _closeSplitter() {
        this._element.remove() // For now - needs to be further connected with SplitterMode for full closing
    }
}