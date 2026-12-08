export default class TextDataStructure {
    constructor(text = "") {
        this._lines = this._splitTextIntoLines(text)
        this.lastLine = this._lines - 1
    }

    _splitTextIntoLines(text) {
        return text.split('\n')
    }

    /**
     * 
     * @returns {[]}
     */
    lines() {
        return this._lines
    }

    /**
     * 
     * @returns {Number}
     */
    getMaxLines() {
        return this.lastLine
    }
}