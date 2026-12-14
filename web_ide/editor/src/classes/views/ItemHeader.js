import { ItemView } from "../ItemView.js"

export class ItemHeader {
    /**
     * 
     * @param {Number} id
     * @param {String} title
     * @param {ItemView} parent
     */
    constructor(id, title, parent) {
        this.id = id
        this.title = title
        this.element = document.getElementById(`item-header-${id}`)
        this.closingButton = this.element.children[1]
        this.title = this.element.children[0]
        this.title.textContent = title
        this.parent = parent
        this.closingButton.addEventListener('click', () => {
            parent.close()
            this.element.remove()
        })
    }

}