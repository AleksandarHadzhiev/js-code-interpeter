import { Position, TextPositionRange } from "./TextPosition.js"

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
    join(text = "") {
        return `${this._start}${text}${this._end}`
    }

    /**
     * @returns {String}
     */
    get start() { return this._start }

    /**
     *  
     * @param {String} text 
    */
    set start(text) {
        this._start = text
    }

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
     * @returns {{line: Number, text: String}}
     */
    insertText(position, text) {
        // Make sure it is in actual line of the text
        if (position.line < 0 || position.line > this.lastLine) return false
        // Simple text insertion is just adding text at certain poistion.
        let edit = null
        if (text !== '\n') {
            edit = this._insertTextByTyping(position, text)
            this.lastLine = this._lines.length
            return {
                line: edit.line,
                text: edit.text
            }
        }
        else if (text === '\n') {
            edit = this._insertNewLine(position)
            this.lastLine = this._lines.length
            return {
                line: edit.line,
                text: ''
            }
        }
    }

    /**
     * It should receive line where the insertion will be done and index at that line
     * @param {Position} position
     * @param {String} text 
     * @returns {{line: Number, text: String}}
     */
    _insertTextByTyping(position, text) {
        const line = this._getLineAtIndex(position.line)
        const slicedLine = this._splitLine(line, position.column)
        if (text.includes('\n')) {
            const { linesToInsert, lastLineBeforeMerge } = this._getLinesToInsert(slicedLine, text)
            const linesUpTo = this._lines.slice(0, position.line)
            this._insertNewLines(linesToInsert, linesUpTo)
            this._joinLinesBackTogether(position, linesUpTo)
            return { line: linesUpTo.length - 1, text: lastLineBeforeMerge }
        }
        else {
            const newLine = slicedLine.join(text)
            this._lines[position.line] = newLine
            return { line: position.line, text: `${slicedLine.start}${text}` }
        }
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
        const lastLinebeforeMerge = linesInTextToInsert[linesInTextToInsert.length - 1]
        linesInTextToInsert[linesInTextToInsert.length - 1] = `${lastLinebeforeMerge}${slicedLine.end}`
        linesToInsert.push(...linesInTextToInsert)
        return { linesToInsert: linesToInsert, lastLineBeforeMerge: lastLinebeforeMerge }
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
        return { line: linesUpTo.length - 1, text: '' }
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

    /**
     * 
     * @param {Position} position 
     */
    removeText(position) {
        if (position.column > 0) {
            return this._removeTextOnLine(position)
        }
        if (position.line > 0) {
            return this._removeLine(position)
        }
    }

    /**
     * 
     * @param {Position} position 
     * @returns {{line: Number, text: String}}
     */
    _removeTextOnLine(position) {
        const line = this._getLineAtIndex(position.line)
        const slicedLine = this._splitLine(line, position.column)
        slicedLine.start = slicedLine.start.substring(0, position.column - 1)
        this._lines[position.line] = slicedLine.join("")
        return { line: position.line, text: slicedLine.start }
    }

    /**
     * 
     * @param {Position} position 
     * @returns {{line: Number, text: String}}
     */
    _removeLine(position) {
        const linesUpTo = this._lines.slice(0, position.line)
        const textOnLone = this._lines[position.line]
        const lineBeforeMerge = linesUpTo[linesUpTo.length - 1]
        linesUpTo[linesUpTo.length - 1] = `${lineBeforeMerge}${textOnLone}`
        this._joinLinesBackTogether(position, linesUpTo)
        this.lastLine = this._lines.length
        return { line: position.line - 1, text: lineBeforeMerge }
    }

    /**
     * 
     * @param {TextPositionRange} postionRange 
     * @param {String} text 
     */
    editOnTextSelection(postionRange, text) {
        const { linesUpTo, lineBeforeMerge } = this._sliceToStartTextPostion(postionRange.start)
        const { linesAfter, linesAfterMerge } = this._sliceToEndTextPostion(postionRange.end)
        if (text === "backspace") {
            linesUpTo[linesUpTo.length - 1] += linesAfterMerge
            this._lines = linesUpTo.concat(linesAfter)
            return { line: postionRange.start.line, text: lineBeforeMerge }
        }
        else {
            console.log("HMM")
            if (text.includes('\n')) {
                const textAsLines = this._temp(text, linesUpTo)
                const textToSpot = linesUpTo[linesUpTo.length - 1]
                textAsLines[textAsLines.length - 1] += linesAfterMerge
                const linesAfterText = linesUpTo.concat(textAsLines)
                this._lines = linesAfterText.concat(linesAfter)
                return { line: postionRange.start.line, text: textToSpot }
            }
            else {
                const textAsLines = this._temp(text, linesUpTo)
                const textToSpot = linesUpTo[linesUpTo.length - 1]
                linesUpTo[linesUpTo.length - 1] += linesAfterMerge
                const linesAfterText = linesUpTo.concat(textAsLines)
                this._lines = linesAfterText.concat(linesAfter)
                return { line: postionRange.start.line, text: textToSpot }
            }
        }
    }

    /**
     * 
     * @param {Position} position 
     */
    _sliceToStartTextPostion(position) {
        const lineUpTo = position.line
        const linesUpTo = this._lines.slice(0, lineUpTo)
        const line = this._lines[lineUpTo]
        const sliced = this._splitLine(line, position.column)
        linesUpTo.push(sliced.start)
        return { linesUpTo: linesUpTo, lineBeforeMerge: sliced.start }
    }

    /**
 * 
 * @param {Position} position 
 */
    _sliceToEndTextPostion(position) {
        const lineUpTo = position.line
        const linesAfter = this._lines.slice(lineUpTo + 1, this._lines.length)
        const line = this._lines[lineUpTo]
        const sliced = this._splitLine(line, position.column)
        return { linesAfter: linesAfter, linesAfterMerge: sliced.end }
    }

    /**
     * 
     * @param {String} text 
     * @param {[String]} linesUpTo 
     */
    _temp(text, linesUpTo) {
        const textAsLines = text.split('\n')
        linesUpTo[linesUpTo.length - 1] += textAsLines.shift()
        return textAsLines
    }

    /**
     * 
     * @param {[String]} lines 
     * @param {String} lineAfterMerge 
     */
    _temp2(lines, lineAfterMerge) {
        lines[lines.length - 1] += lineAfterMerge
    }

    /**
     * 
     * @param {[String]} linesUpTo 
     * @param {[String]} textAsLines 
     */
    _temp3(linesUpTo, textAsLines) {
        textAsLines.forEach(line => {
            linesUpTo.push(line)
        });
    }
}