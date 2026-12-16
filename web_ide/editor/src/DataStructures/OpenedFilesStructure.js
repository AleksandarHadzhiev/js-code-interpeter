import ProjectFile from "../classes/projectFile.js"
import { ItemHeader } from "../classes/views/ItemHeader.js"

export class OpenedFilesStructure {
    /**
     * @param {String} id 
     */
    constructor(id) {
        this.id = id
        this.head = null
        this.size = 0
        this.addedFiles = new Map()
    }

    /**
     * 
     * @param {ProjectFile} file 
     * @returns {ItemHeader} 
     */
    addFile(file) {
        console.log(file)
        if (this.addedFiles.get(file.name)) return this.addedFiles.get(file.name)
        const node = new OpenedFile(file)
        node.build(this.id)
        if (!this.head) {
            this.head = node
            this.size += 1
        }
        else {
            node.prev = this.head
            this.head = node
            this.size += 1
        }
        this.addedFiles.set(file.name, node.view)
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
        console.log(this.value)
        this.view = new ItemHeader(id, this.value.name, null)
    }

    _isCurrentActive(title) {
        return this.value.name === title
    }
}