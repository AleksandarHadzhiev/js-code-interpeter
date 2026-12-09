import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { getPosition } from "../functions/textOperations.js";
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
     * @param {{line: Number, column: Number}} position 
     */
    notify(text, position) {
        if (text === "backspace") return this.trigger.removeText(position)
        return this.trigger.insertText(position, text)
    }
}