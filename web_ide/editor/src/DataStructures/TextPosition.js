export class Position {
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

export class TextPositionRange {
    /**
     * 
     * @param {Position} start 
     * @param {Position} end 
     */
    constructor(start, end) {
        this.start = start
        this.end = end
    }
}