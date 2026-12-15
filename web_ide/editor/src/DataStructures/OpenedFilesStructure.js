import ProjectFile from "../classes/projectFile.js"

export class OpenedFilesStructure {
    constructor() {
        this.head = null
        this.size = 0
    }

    /**
     * 
     * @param {ProjectFile} file 
     */
    addFile(file) {
        const node = new OpenedFile(file)
        if (!this.head) {
            this.head = node
            this.size += 1
            return
        }
        node.prev = this.head
        this.head = node
        this.size += 1
        return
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
        this.prev = null
    }

    _isCurrentActive(title) {
        return this.value.name === title
    }
}