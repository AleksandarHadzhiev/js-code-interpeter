import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"
import ProjectFile from "../projectFile.js"

const CLOSING_BUTTON_TEXT = "x"

export class ItemsMenuView {
    /**
     * 
     * @param {String} id 
     */
    constructor(id) {
        this.element = document.getElementById(`items-menu-${id}`)
        this.activeHeader = null
        this.items = new OpenedFilesStructure(id)

        this.element.addEventListener('click', (event) => {
            const textContent = event.target.textContent
            if (this._isClosingButton(textContent)) this._closeHeader(event.target)
            else this._changeActiveHeader(textContent)
        })
    }


    /**
     * @param {ProjectFile} projectFile
     */
    addFile(projectFile) {
        if (this._isFirstFile())
            this._assignToActiveHeader(projectFile)
        else this._setNewActiveHeader(projectFile)
    }

    _isFirstFile() {
        return !this.activeHeader
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _assignToActiveHeader(projectFile) {
        this.activeHeader = this.items.addFile(projectFile)
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _setNewActiveHeader(projectFile) {
        if (this._isNotActiveHeader(projectFile))
            this.activeHeader.disactivate()
        this.activeHeader = this.items.addFile(projectFile)
        this.activeHeader.activate()
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _isNotActiveHeader(projectFile) {
        return this.activeHeader.headerTitle !== projectFile.name
    }

    /**
     * @param {String} textContent
     */
    _isClosingButton(textContent) {
        return textContent === CLOSING_BUTTON_TEXT
    }

    /**
     * @param {String} textContent
     */
    _changeActiveHeader(textContent) {
        const header = this.items.getFile(textContent)
        if (!header) return
        this.activeHeader.disactivate()
        header.activate()
        this.activeHeader = header
    }

    /**
     * @param {HTMLElement} target
     */
    _closeHeader(target) {
        const textContent = getTitleOfHeader(target)
        const view = this.items.removeFile(textContent)
        console.log(view)
        console.log(this.items)
    }
}

/**
 * 
 * @param {HTMLElement} target 
 * @returns {String}
 */
function getTitleOfHeader(target) {
    return target.parentElement.children[0].textContent
}