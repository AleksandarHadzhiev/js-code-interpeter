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
        console.log(this.element)
        console.log(this.closingButton)

        this.closingButton.addEventListener('click', () => {
            this.closeItem()
        })
    }

}