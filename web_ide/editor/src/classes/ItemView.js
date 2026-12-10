import { CodeEditor } from "./codeEditor.js"
import CodeLoader from "./codeLoader.js"

export class ItemView {
    constructor() {
        this._element = null
        this._editor = null
    }

    /** 
     * @param {CodeEditor} editor
     */
    set editor(editor) {
        this._editor = editor

    }

    /**
     * @param {HTMLElement} element
     */
    set element(element) {
        this._element = element
    }
}