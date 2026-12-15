import { SplitView } from "../SplitView.js"
export class ItemHeader {
    /**
     * 
     * @param {Number} id
     * @param {String} title
     * @param {SplitView} parent
     */
    constructor(id, title, parent) {
        this.id = id
        this.title = title
        this.headerId = `${id}-${title}`
        this.element = document.getElementById(`item-header-${this.headerId}`)
        this.closingButton = this.element.children[1]
        this.title = this.element.children[0]
        this.title.textContent = title
        this.parent = parent
        this.closingButton.addEventListener('click', () => {
            parent.close(this.id)
            this.element.remove()
        })

        this.element.addEventListener('click', () => {
            this._temp()
        })
    }

    _temp() {
        const activeElement = this.parent.activeHeader
        if (!this.isActive(activeElement.headerId)) {
            activeElement.disactivate()
            this.activate()
        }
    }

    isActive(id) {
        return this.headerId !== id ? false : true
    }

    disactivate() {
        this.element.classList.remove('active-header')
    }

    activate() {
        this.element.classList.add('active-header')
        this.parent.activeHeader = this
    }

}