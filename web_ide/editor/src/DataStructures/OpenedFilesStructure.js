import ProjectFile from "../classes/projectFile.js"
import { ItemHeader } from "../classes/views/ItemHeader.js"

export class OpenedFilesStructure {
    /**
     * @param {String} id 
     */
    constructor(id) {
        this.id = id
        this.current = null
        this.size = 0
        this.addedFiles = new Map()
    }

    /**
     * 
     * @param {ProjectFile} file 
     * @returns {ItemHeader} 
     */
    addFile(file) {
        if (this._isAlreadyOpen(file.name)) return this.getFile(file.name)
        const node = new OpenedFile(file)
        node.build(this.id)
        if (!this.current) {
            this.current = node
            this.size += 1
        }
        else {
            node.prev = this.current
            this.current = node
            this.size += 1
        }
        this.addedFiles.set(file.name, node)
        return node.view
    }

    /**
     * 
     * @param {String} title 
     * @returns {ProjectFile}
     */
    getFile(title) {
        if (!this.head) return
        if (!this.head._isCurrentActive(title)) return
        this.head = this.head.prev
        this.size -= 1
        return this.head.value
    }
}

class OpenedFile {
    /**
     * 
     * @param {ProjectFile} value 
     */
    constructor(value) {
        this.value = value
        this.view = null
        this.prev = null
    }

    /**
     * 
     * @param {String} id 
     */
    build(id) {
        this.view = new ItemHeader(id, this.value.name, null)
    }

    _isCurrentActive(title) {
        return this.value.name === title
    }
}