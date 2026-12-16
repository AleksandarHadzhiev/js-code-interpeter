import ProjectFile from "../classes/projectFile.js"
import { SplitView } from "../classes/views/SplitView.js"

export class Splits {
    constructor() {
        this.current = null
        this.size = 0
    }

    /**
     * @param {ProjectFile} projectFile 
     * @param {String} id 
     */
    open(projectFile, id) {
        let split = null
        if (this._isNotInitialized()) split = this._init(projectFile, id)
        else split = this._add(projectFile, id)
        this.size += 1
        return split
    }

    _isNotInitialized() {
        return !this.current
    }

    /**
     * @param {ProjectFile} projectFile 
     * @param {String} id 
    */
    _buildSplit(projectFile, id) {
        const split = new Split(id)
        split.view.addFileToMenu(projectFile)
        return split
    }

    /**
     * @param {ProjectFile} projectFile 
     * @param {String} id 
    */
    _init(projectFile, id) {
        this.current = this._buildSplit(projectFile, id)
        return this.current
    }

    /**
     * @param {ProjectFile} projectFile 
     * @param {String} id 
    */
    _add(projectFile, id) {
        const split = this._buildSplit(projectFile, id)
        split.prev = this.current
        this.current.next = split
        this.current = split
        return split
    }
}

class Split {
    constructor(id) {
        this.view = new SplitView(id)
        this.prev = null
        this.next = null
        this.id = id
    }
}