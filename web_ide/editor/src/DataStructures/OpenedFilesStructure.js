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
        console.log(this)
        return node.view
    }

    /**
     * 
     * @param {String} title 
     * @returns {ProjectFile}
     */
    removeFile(title) {
        if (this._isCurrentActive(title)) return this._goBackOne().view
        return "VIEW"
    }

    _goBackOne() {
        const isRemoved = this.addedFiles.delete(this.current.fileName)
        if (!isRemoved) console.log("SOMETHING WRONG IN THE CHAIN")
        const prev = this.current.prev
        const prevToThePrev = this._cleanUpNodesWhichShouldNotExist(prev)
        prev.prev = prevToThePrev
        this.current = prev
        this.size -= 1
        console.log(this)
        return this.current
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

    /**
     * 
     * @param {OpenedFile} prev 
     * @returns {OpenedFile}
     */
    _cleanUpNodesWhichShouldNotExist(prev) {
        // Still in the working process
        let prevToThePrev = prev.prev
        // Here it is used to check if it exists -> true: exists, false: removed
        while (!this._isAlreadyOpen(prevToThePrev.fileName)) {
            this.size -= 1
            prevToThePrev = prevToThePrev.prev
            console.log(prevToThePrev.fileName)
        }
        return prevToThePrev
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