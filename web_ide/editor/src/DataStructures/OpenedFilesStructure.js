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

    get amountOfopenedFiles() {
        this.addedFiles.size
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
        }
        else {
            node.prev = this.current
            this.current = node
        }
        this.size += 1
        this.addedFiles.set(file.name, node)
        return node.view
    }

    /**
     * 
     * @param {String} title 
     * @returns {OpenedFile}
     */
    removeFile(title) {
        this.size -= 1
        const openedFile = this.addedFiles.get(title)
        this.addedFiles.delete(title)
        if (this.addedFiles.size === 0) return this._closeAll()
        if (this._isCurrentActive(title)) return this._closeActive()
        return openedFile
    }

    _closeAll() {
        this.size = 0
        this.current = null
        return null
    }

    _closeActive() {
        const toReturn = this.current
        // We select the file before it
        let prev = this.current.prev
        console.log(prev)
        // We check if it is an opened file
        console.log(this.addedFiles)
        const openedFile = this.addedFiles.get(prev.fileName)
        // if it isn't we go back one
        if (openedFile === undefined) prev = this._goBackOne(prev.prev)
        // Update the exisiting to be the new active
        console.log(prev)
        this.current = prev
        return toReturn
    }

    /**
     * 
     * @param {OpenedFile} prev 
     * @returns {OpenedFile}
     */
    _goBackOne(prev) {
        this.size -= 1
        // We check if you exist as an opened file
        const openedFile = this.addedFiles.get(prev.fileName)
        // If you don't we repeat
        if (openedFile === undefined) prev = this._goBackOne(prev.prev)
        // If you do we return you
        return prev
    }

    /**
     * @param {String} title
     * @returns {ItemHeader | null}
     */
    getFile(title) {
        if (this._isCurrentActive(title)) return this.current.view
        const node = this._buildAReplica(title)
        this.current = node
        this.size += 1
        return this.current.view
    }

    _buildAReplica(title) {
        const existingNode = this.addedFiles.get(title)
        const node = new Replica(existingNode.value)
        node.view = existingNode.view
        node.prev = this.current
        return node
    }

    /**
     * 
     * @param {String} title 
     * @returns {Boolean}
     */
    _isAlreadyOpen(title) {
        return this.addedFiles.get(title) !== undefined
    }

    /**
     * 
     * @param {String} title 
     * @returns {Boolean}
     */
    _isCurrentActive(title) {
        return this.current.fileName === title
    }
}

export class OpenedFile {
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
        this.view = new ItemHeader(id, this.value.name)
    }

    get fileName() { return this.value.name }
}

class Replica {
    /**
 * 
 * @param {ProjectFile} value 
 */
    constructor(value) {
        this.value = value
        this.view = null
        this.prev = null
    }
    get fileName() { return this.value.name }
}