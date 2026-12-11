import CaretBuilder from "./caretBuilder.js"
import { calculateTopOffset } from "../calculators/calculateTopOffsetForLine.js"

export default class LineSelector {
    /**
     * 
     * @param {MouseEvent} event 
     */
    constructor(event, contentElement) {
        this.mouseEvent = event
        this.contentElement = contentElement
    }

    /**
     * 
     * @param {Number} id 
     */
    selectLine(id) {
        const targetElement = this.mouseEvent.currentTarget
        const topOffset = targetElement.offsetTop
        const selector = this._buildSelector()
        this._positionSelectorBasedonTarget(selector, topOffset)
        const caretBuilder = new CaretBuilder(id)
        caretBuilder.buildCaretForLineSelection(topOffset)
        this.contentElement.prepend(selector)
    }

    _buildSelector() {
        let selector = document.getElementById('line-selector')
        if (selector) {
            selector.remove()
        }
        selector = document.createElement('div')
        selector.classList.add('line-selector')
        selector.setAttribute('id', 'line-selector')
        return selector
    }


    /**
     * @param {Number} id 
     * @param {Number} lineId
     * @param {HTMLElement} contentElement
     */
    selectLineForClickOnEmptySpace(id, lineId, contentElement) {
        const caretBuilder = new CaretBuilder(id)
        const selector = this._buildSelector()
        this._positionSelectorBasedonTarget(selector, calculateTopOffset(lineId))
        caretBuilder.buildCaretForLineSelectionOnClickingEmptySpace(lineId, contentElement)
        this.contentElement.prepend(selector)
    }

    /**
     * @param {HTMLElement} selector 
     * @param {Number} topOffset
     */
    _positionSelectorBasedonTarget(selector, topOffset) {
        selector.style = `top: ${topOffset}px;`
    }
}