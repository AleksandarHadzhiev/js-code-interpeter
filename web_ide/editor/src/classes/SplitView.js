import { ItemView } from "./ItemView"

export class SplitView {
    /**
     * 
     * @param {String} backgroundColor 
     */
    constructor(backgroundColor) {
        // What should the view do??
        // 1. It should get the sizes which the split can take.
        // 2. It should update the sizes to the element its related to.
        this._heightInPercentage = 100
        this.widthInPercentage = 100
        this.backgroundColor = backgroundColor
        this._element = null
        this.items = []
    }

    /**
     * @param {HTMLElement} element 
     */
    set element(element) {
        this._element = element
        this._updateStyle()
        this.items.push(new ItemView(element))
    }

    get element() { return this._element }

    /** 
     * @param {Number} width 
     */
    setWidthInPercentage(width) {
        console.log(width)
        this.widthInPercentage = width
        console.log(this.widthInPercentage)
        if (this._element)
            this._updateStyle()
    }

    _updateStyle() {
        this._element.style = `
            width: ${this.widthInPercentage}%; 
            height: ${this._heightInPercentage}%; 
            border: white 2px solid;
            background-color: ${this.backgroundColor};
            `
    }
}