class Position {
    /**
     * 
     * @param {Number} line 
     * @param {Number} column 
     */
    constructor(line, column) {
        this.line = line
        this.column = column
    }
}

class SlicedText {
    constructor(start, end) {
        this._start = start
        this._end = end
    }

    /**
     * 
     * @param {String} text
     * @returns {String} 
     */
    join(text) {
        return `${this._start}${text}${this._end}`
    }

    get start() { return this._start }
}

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

    /**
     * It should receive line where the insertion will be done and index at that line
     * @param {Position} position
     * @param {String} text 
     */
    insertText(position, text) {
        console.log(position)
        console.log(text)
        // Make sure it is in actual line of the text
        if (position.line < 0 || position.line > this.lastLine) return false
        // Simple text insertion is just adding text at certain poistion.
        const slicedLine = this._insertTextByTyping(position, text)
        return `${slicedLine.start}${text}`
    }

    /**
     * It should receive line where the insertion will be done and index at that line
     * @param {Position} position
     * @param {String} text 
     */
    _insertTextByTyping(position, text) {
        const line = this._getLineAtIndex(position.line)
        const slicedLine = this._splitLine(line, position.column)
        const newLine = slicedLine.join(text)
        this._lines[position.line] = newLine
        return slicedLine
    }

    /**
     * 
     * @param {Number} index
     */
    _getLineAtIndex(index) {
        return this._lines[index]
    }

    /**
     * 
     * @param {String} line 
     * @param {Number} column
    */
    _splitLine(line, column) {
        const start = line.slice(0, column)
        const end = line.slice(column, line.length)
        return new SlicedText(start, end)
    }

}