export default class TextDataStructure {
    constructor(text = "") {
        this._lines = this._splitTextIntoLines(text)
    }

    _splitTextIntoLines(text) {
        const lines = text.split('\n')
        this.lastLine = lines.length
        return lines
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