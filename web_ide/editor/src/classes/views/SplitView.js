import ProjectFile from "../projectFile.js"
import { ItemsMenuView } from "./ItemsMenu.js"
import { ItemView } from "./ItemView.js"

export class SplitView {
    /**
     * 
     * @param {String} id 
     * @param {Function} closeSplit 
     */
    constructor(id, closeSplit) {
        this.element = document.getElementById(`split-${id}`)
        this.itemsMenu = new ItemsMenuView(id, (() => {
            closeSplit()
            this.close()
            this.element.remove()
        }),
            ((projectFile) => { this.editorView.load(projectFile) }),
            ((closed, opened) => {
                this.closeEditor(closed, opened)
            })
        )
        this.editorView = new ItemView(id)

    }

    /**
     * @param {ProjectFile} projectFile
     */
    addFileToMenu(projectFile) {
        this.itemsMenu.addFile(projectFile)
    }

    /**
     * @param {ProjectFile} closed
     * @param {ProjectFile} opened
     */
    closeEditor(closed, opened) {
        this.editorView.closeEditor(closed, opened)
    }

    close() {
        this.editorView = null
    }
}