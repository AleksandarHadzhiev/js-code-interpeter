import { SplitView } from "../SplitView.js"
export class ItemHeader {
    /**
     * 
     * @param {Number} id
     * @param {String} headerTitle
     * @param {SplitView} parent
     */
    constructor(id, headerTitle, parent) {
        this.id = id
        this.headerTitle = headerTitle
        this.headerId = `${id}-${headerTitle}`
        this.element = document.getElementById(`item-header-${this.headerId}`)
        this.closingButton = this.element.children[1]
        this.header = this.element.children[0]
        this.header.textContent = headerTitle
        this.parent = parent
        this.closingButton.addEventListener('click', () => {
            parent.close(this.id, this.headerTitle)
            this.element.remove()
        })

        this.element.addEventListener('click', () => {
            this.activate()
        })
    }

    activate() {
        const activeElement = this.parent.activeHeader
        if (!this.isActive(activeElement.headerId)) {
            activeElement.disactivate()
            this.element.classList.add('active-header')
            this.parent.activeHeader = this
            this.parent.files.addFile(this.headerTitle)
        }
    }

    isActive(id) {
        return this.headerId !== id ? false : true
    }

    disactivate() {
        this.element.classList.remove('active-header')
    }
}