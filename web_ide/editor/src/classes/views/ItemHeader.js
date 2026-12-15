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
        this.element = document.getElementById(`item-header-${id}-${title}`)
        this.closingButton = this.element.children[1]
        this.title = this.element.children[0]
        this.title.textContent = title
        this.parent = parent
        this.closingButton.addEventListener('click', () => {
            parent.close(this.id)
            this.element.remove()
        })
    }

}