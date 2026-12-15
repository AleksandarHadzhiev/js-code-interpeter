import ProjectFile from "../classes/projectFile.js"
import { SplitView } from "../classes/views/SplitView.js"

export class Splits {
    constructor() {
        this.current = null
        this.size = 0
    }

    /**
     * @param {ProjectFile} projectFile 
     */
    open(projectFile) {
        let split = null
        if (this._isNotInitialized()) split = this._init(projectFile)
        else split = this._add(projectFile)
        this.size += 1
        return split
    }

    _isNotInitialized() {
        return !this.current
    }

    /**
     * @param {ProjectFile} projectFile 
    */
    _buildSplit(projectFile) {
        const split = new Split()
        split.view.addFileToMenu(projectFile)
        return split
    }

    /**
     * @param {ProjectFile} projectFile 
    */
    _init(projectFile) {
        this.current = this._buildSplit(projectFile)
        return this.current
    }

    /**
     * @param {ProjectFile} projectFile 
    */
    _add(projectFile) {
        const split = this._buildSplit(projectFile)
        split.prev = this.current
        this.current.next = split
        this.current = split
        return split
    }
}

class Split {
    constructor() {
        this.view = new SplitView()
        this.prev = null
        this.next = null
    }
}