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

    /**
     * @returns {String}
     */
    get start() { return this._start }

    /**
     * @returns {String}
     */
    get end() { return this._end }
}

export default class TextDataStructure {
    constructor(text = "") {
        this._lines = this._splitTextIntoLines(text)
    }

    /**
     * 
     * @param {String} text 
     * @returns {[]}
     */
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
        // Make sure it is in actual line of the text
        if (position.line < 0 || position.line > this.lastLine) return false
        // Simple text insertion is just adding text at certain poistion.
        let slicedLine = null
        if (text !== '\n') {
            slicedLine = this._insertTextByTyping(position, text)
            this.lastLine = this._lines.length
            return `${slicedLine.start}${text}`
        }
        else if (text === '\n') {
            slicedLine = this._insertNewLine(position)
            this.lastLine = this._lines.length
            return `${slicedLine.start}${''}`
        }
    }

    /**
     * It should receive line where the insertion will be done and index at that line
     * @param {Position} position
     * @param {String} text 
     */
    _insertTextByTyping(position, text) {
        const line = this._getLineAtIndex(position.line)
        const slicedLine = this._splitLine(line, position.column)
        if (text.includes('\n')) {
            const linesToInsert = this._getLinesToInsert(slicedLine, text)
            const linesUpTo = this._lines.slice(0, position.line)
            this._insertNewLines(linesToInsert, linesUpTo)
            this._joinLinesBackTogether(position, linesUpTo)
        }
        else {
            const newLine = slicedLine.join(text)
            this._lines[position.line] = newLine
        }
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

    /**
     * 
     * @param {SlicedText} slicedLine 
     * @param {String} text 
     * @returns 
     */
    _getLinesToInsert(slicedLine, text) {
        const linesToInsert = [slicedLine.start]
        const linesInTextToInsert = text.split('\n')
        linesInTextToInsert[linesInTextToInsert.length - 1] = `${linesInTextToInsert[linesInTextToInsert.length - 1]}${slicedLine.end}`
        linesToInsert.push(...linesInTextToInsert)
        return linesToInsert
    }

    /**
     * 
     * @param {Position} position 
     */
    _insertNewLine(position) {
        const line = this._getLineAtIndex(position.line)
        const slicedLine = this._splitLine(line, position.column)
        const linesUpTo = this._lines.slice(0, position.line)
        this._insertNewLines([slicedLine.start, slicedLine.end], linesUpTo)
        this._joinLinesBackTogether(position, linesUpTo)
        return slicedLine
    }

    /**
     * 
     * @param {[String]} linesToInsert
     * @param {[]} linesUpTo 
     */
    _insertNewLines(linesToInsert, linesUpTo) {
        linesUpTo.push(...linesToInsert);
    }

    /**
     * 
     * @param {Position} position 
     * @param {[]} linesUpTo 
     */
    _joinLinesBackTogether(position, linesUpTo) {
        const linesAfter = this._lines.slice(position.line + 1, this._lines.length)
        this._lines = linesUpTo.concat(linesAfter)
    }
}