import { OpenedFilesStructure } from "../../DataStructures/OpenedFilesStructure.js"
import ProjectFile from "../projectFile.js"

const CLOSING_BUTTON_TEXT = "x"

export class ItemsMenuView {
    /**
     * 
     * @param {String} id 
     * @param {Function} closeSplit 
     * @param {Function} loadFile 
     * @param {Function} loadNewFile 
     */
    constructor(id, closeSplit, loadFile, loadNewFile) {
        this.element = document.getElementById(`items-menu-${id}`)
        this.activeHeader = null
        this.close = () => {
            closeSplit()
        }
        this.loadFile = (file) => {
            loadFile(file)
        }
        this.reload = (closedFile, openedFile) => {
            loadNewFile(closedFile, openedFile)
        }
        this.items = new OpenedFilesStructure(id)
        this.element.addEventListener('click', (e) => {
            const target = e.target
            const text = target.textContent
            if (this._isClosingButton(text)) this._closeHeader(target)
            else this._changeActiveHeader(text)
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
        this.loadFile(projectFile)
    }

    /**
     * @param {ProjectFile} projectFile
     */
    _setNewActiveHeader(projectFile) {
        if (this._isNotActiveHeader(projectFile))
            this.activeHeader.disactivate()
        this._assignToActiveHeader(projectFile)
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
        const openedFile = this.items.getFile(textContent)
        const header = openedFile.view
        if (!header) return
        this.activeHeader.disactivate()
        header.activate()
        this.loadFile(openedFile.value)
        this.activeHeader = header
    }

    /**
     * @param {HTMLElement} target
     */
    _closeHeader(target) {
        const textContent = getTitleOfHeader(target)
        const openedFile = this.items.removeFile(textContent)
        if (openedFile === null) {
            this.close()
        }
        else if (this._isNotActiveHeader(openedFile.value)) {
            openedFile.view.close()
        }
        else {
            openedFile.view.close()
            openedFile.prev.view.activate()
            this.activeHeader = openedFile.prev.view
            this.reload(openedFile.value, openedFile.prev.value)
        }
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