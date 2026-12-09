import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { TextPositionRange } from "../DataStructures/TextPosition.js";

export class TextEditsObserver {
    constructor() {
        this.trigger = null
    }

    /**
     * @param {TextDataStructure} listener
     */
    setTrigger(listener) {
        this.trigger = listener
    }

    /**
     * @param {String} text
     * @param {TextPositionRange} positionRange 
     */
    notify(text, positionRange) {
        if (positionRange.end === null) {
            const position = positionRange.start
            if (text === "backspace") return this.trigger.removeText(position)
            return this.trigger.insertText(position, text)
        }
        else {
            return this.trigger.editOnTextSelection(positionRange, text)
        }
    }
}