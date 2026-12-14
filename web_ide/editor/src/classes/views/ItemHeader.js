export class ItemHeader {
    /**
     * 
     * @param {Number} id
     * @param {String} title
     * @param {Function} closeItem 
     */
    constructor(id, title, closeItem) {
        this.id = id
        this.title = title
        this.closeItem = closeItem
        this.element = document.getElementById(`item-header-${id}`)
        this.closingButton = this.element.children[1]

        this.closingButton.addEventListener('click', () => {
            const isClosed = this.closeItem()
            if (!isClosed) this.element.remove()
        })
    }

}