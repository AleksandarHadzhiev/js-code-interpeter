import { CodeEditor } from "./codeEditor.js"
import CodeLoader from "./codeLoader.js"

export class ItemView {
    /**
     * 
     * @param {Number} id 
     */
    constructor(id) {
        this._element = null
        this._editor = null
        this.id = id
    }

    /** 
     * @param {CodeEditor} editor
     */
    set editor(editor) {
        this._editor = editor

        editor.setReload(() => {
            this.codeLoader.loadContentFromFileWithName(
                this._editor.textStructure,
                this._editor.longestLine,
                this.id
            )
        })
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
        this.codeLoader = new CodeLoader(
            screen, screen.offsetHeight, null, lineNumerationElement, lineContentElement, null
        )
        this.codeLoader.loadContentFromFileWithName(
            this._editor.textStructure,
            this._editor.longestLine,
            this.id
        )
    }
}