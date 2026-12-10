export class SplitView {
    /**
     * 
     * @param {String} backgroundColor 
     */
    constructor(backgroundColor) {
        // What should the view do??
        // 1. It should get the sizes which the split can take.
        // 2. It should update the sizes to the element its related to.
        this.heightInPercentage = 100
        this.widthInPercentage = 100
        this.backgroundColor = backgroundColor
        this._id = ""
    }

    set id(id) {
        this._id = id
    }

    get id() { return this._id }


}