import { CodeEditor } from "./codeEditor.js"
import CodeLoader from "./codeLoader.js"
import CodePanel from "./codePanel.js"
import ProjectFile from "./projectFile.js"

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
        this.file = null
    }

    /** 
     * @param {CodeEditor} editor
     */
    set editor(editor) {
        this._editor = editor

        editor.setReload(() => {
            this.codePanel.updateForFile(this._file)
        })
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
        const screen = document.getElementById('screen')
        // const contentElement = document.getElementById('content')
        // const screenWidth = screen.offsetWidth
        // const loaderElement = document.getElementById('loader')
        const lineNumerationElement = document.getElementById(`line-numeration-${this.id}`)
        const lineContentElement = document.getElementById(`line-content-parent-${this.id}`)
        this.codePanel = new CodePanel(this.id, this.defaultSidebarPanelWidth, this.resizeDraggerOberver, this.screenResizerObserver)
        // this.codeLoader = new CodeLoader(
        //     screen, screen.offsetHeight, null, lineNumerationElement, lineContentElement, null
        // )
        // this.highligher = new TextHighlighter(
        //     loaderHandler,
        //     codePanelScrollerLoader,
        //     linesLoader,
        //     this.offsetTop,
        //     contentElement,
        //     lineNumerationWidth,
        //     defaultMenuWidth,
        //     screen,
        //     screenHeight,
        //     resizeDraggerObserver,
        //     screenResizerObserver)
        // this.codeLoader.loadContentFromFileWithName(
        //     this._editor.textStructure,
        //     this._editor.longestLine,
        //     this.id
        // )
        this.codePanel.updateForFile(this._file)
    }
}