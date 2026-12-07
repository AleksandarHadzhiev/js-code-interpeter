import { Mutator } from "./mutator.js";

export class PieceTable extends Mutator {
    /**
     * 
     * @param {String} text 
     */
    constructor(text) {
        super(text)
    }

    insertText(insertedText) {
        this.text += insertedText
    }

    removeText() {
    }

    getText() {
        return this.text
    }
}