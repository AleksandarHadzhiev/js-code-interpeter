export class OpenedFilesStructure {
    constructor() {
        this.head = null
        this.size = 0
    }

    /**
     * 
     * @param {String} title 
     */
    addFile(title) {
        const node = new FileTitle(title)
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

    getTitle(title) {
        if (!this.head) return
        if (!this.head._isCurrentActive(title)) return
        this.head = this.head.prev
        this.size -= 1
        return this.head.prev.title
    }
}

class FileTitle {
    constructor(value) {
        this.value = value
        this.prev = null
    }

    _isCurrentActive(title) {
        return this.head.value == title
    }
}