export default class TextDataStructure {
    constructor(text = "") {
        this._lines = this._splitTextIntoLines(text)
    }

    _splitTextIntoLines(text) {
        return text.split('\n')
    }

    lines() {
        return this._lines
    }
}