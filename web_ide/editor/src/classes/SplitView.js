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
        this._widthInPercentage = 100
        this.backgroundColor = backgroundColor
        this._element = null
    }

    /**
     * @param {HTMLElement} element 
     */
    set element(element) {
        this._element = element
    }

    get element() { return this._element }

    set widthInPercentage(width) {
        this._widthInPercentage = width
        this._element.style = `
            width: ${width}%; 
            height: ${this._heightInPercentage}%; 
            border: white 2px solid;
            background-color: ${this.backgroundColor};
            `
    }
}