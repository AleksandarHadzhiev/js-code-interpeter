import LineBUilder from "../lineBuilder.js"
import Line from "./Line.js"
import LineSelector from "../selectionMechanisms/lineSelector.js"
import TextDataStructure from "../../DataStructures/TextDataStructure.js"

export default class LinesLoader {
    /**
     * @param {Number} maxVisibleLinesOnScreen 
     * @param {Number} minLineHeight  
     * @param {HTMLElement} lineContentElement
     * @param {HTMLElement} lineNumerationElement  
    */
    constructor(maxVisibleLinesOnScreen, minLineHeight, lineContentElement, lineNumerationElement) {
        this.lineContentElement = lineContentElement
        this.lineNumerationElement = lineNumerationElement
        this.firstVisibleLine = 0
        this.lastVisibleLine = this.firstVisibleLine + maxVisibleLinesOnScreen
        this.maxVisibleLinesOnScreen = maxVisibleLinesOnScreen
        this.previousLastVisibleLine = this.lastVisibleLine
        this.lineHeightInPixels = minLineHeight
        this.textDataStructure = null
        this.id = 0
    }

    /**
     * 
     * @returns {Number}
     */
    getMaxLines() {
        if (this.textDataStructure) return this.textDataStructure.getMaxLines()
        return 0
    }

    /**
     * 
     * @param {TextDataStructure} text 
     * @param {Number} id
     */
    loadContentForText(text, id) {
        this.contentElement = document.getElementById(`content-${id}`)
        this.textDataStructure = text
        this.id = id
        const linesElements = this.lineNumerationElement.childNodes
        if (linesElements.length <= 0) {
            this._buildLines(id)
        }
        else {
            this._reloadLinesOnLoadingNewText(linesElements, id)
        }
    }

    /**
     * 
     * @param {Number} topOffset 
     * @param {Number} id 
     */
    reloadLines(topOffset, id) {
        this.firstVisibleLine = Math.floor(topOffset / this.lineHeightInPixels)
        this.lastVisibleLine = this.firstVisibleLine + this.maxVisibleLinesOnScreen
        this.loadLines(id)
        this.previousLastVisibleLine = this.lastVisibleLine
    }

    setMaxVisibleLinesOnScreen(newMaxVisibleLinesOnScreen) {
        this.maxVisibleLinesOnScreen = newMaxVisibleLinesOnScreen
        this.lastVisibleLine = this.firstVisibleLine + this.maxVisibleLinesOnScreen
        this.previousLastVisibleLine = this.lastVisibleLine
    }

    updateMaxVisibleLinesOnScreen(newMaxVisibleLinesOnScreen) {
        this.maxVisibleLinesOnScreen = newMaxVisibleLinesOnScreen
        this.lastVisibleLine = this.firstVisibleLine + this.maxVisibleLinesOnScreen
        this._reloadLinesForResize()
        this.previousLastVisibleLine = this.lastVisibleLine
    }

    /**
     * @param {Number} id
     */
    loadLines(id) {
        console.log(id)
        this.lineNumerationElement.replaceChildren()
        this.lineContentElement.replaceChildren()
        this._buildLines(id)
    }


    /**
     * 
     * @param {Number} id 
     */
    _buildLines(id) {
        for (let index = this.firstVisibleLine; index < this.lastVisibleLine; index++) {
            this._buildLineForIndex(index, id)
        }
    }

    /**
     * 
     * @param {Number} index 
     * @param {Number} id 
     */
    _buildLineForIndex(index, id) {
        const line = new Line(index, this.textDataStructure.lines())
        this._addNumerationElementToSection(line, id)
        this._addLineContentToContent(line, id)
    }

    /**
     * 
     * @param {Line} line 
     * @param {Number} id 
     */
    _addNumerationElementToSection(line, id) {
        const lineNumeration = this._buildLineNumerationElementForLine(line, id)
        if (document.getElementById(`numeration-${line.index}-${id}`) == null) {
            this.lineNumerationElement.appendChild(lineNumeration)
        }
    }

    /**
     * 
     * @param {Line} line 
     * @param {Number} id 
     * @returns {HTMLElement}
     */
    _buildLineNumerationElementForLine(line, id) {
        const lineNumeration = document.createElement('span')
        lineNumeration.classList.add('numeration')
        lineNumeration.setAttribute('id', `numeration-${line.index}-${id}`)
        lineNumeration.style = `top:${line.index * this.lineHeightInPixels}px;`
        lineNumeration.textContent = line.numeration
        return lineNumeration
    }

    /**
     * 
     * @param {Line} line 
     * @param {Number} id
     */
    _addLineContentToContent(line, id) {
        const lineContent = this._buildLineWithContent(line, id)
        if (document.getElementById(`${line.index}-${id}`) == null) {
            this.lineContentElement.appendChild(lineContent)
        }
    }

    /**
     * 
     * @param {Line} line 
     * @param {Number} id 
     * @returns {HTMLElement}
     */
    _buildLineWithContent(line, id) {
        const builder = new LineBUilder(line.content)
        const lineElement = builder.buildLine(line.index, id)
        lineElement.classList.add('line-content')
        lineElement.style = `top:${line.index * this.lineHeightInPixels}px;`
        lineElement.addEventListener('mousedown', (event) => {
            const lineSeleect = document.getElementById('line-selector')
            if (lineSeleect) lineSeleect.remove()
        })
        lineElement.addEventListener('mouseup', (event) => {
            const range = document.getSelection().getRangeAt(0)
            const isSameIndex = range.endOffset == range.startOffset
            const isSameElement = range.startContainer.parentElement.offsetLeft == range.endContainer.parentElement.offsetLeft
            const isSameLine = range.startContainer.parentElement.parentElement.offsetTop == range.endContainer.parentElement.parentElement.offsetTop
            if (isSameIndex && isSameElement && isSameLine) {
                const lineSelector = new LineSelector(event, this.contentElement)
                lineSelector.selectLine(this.id)
                document.getElementById('writer').focus()
                document.getElementById('writer').dispatchEvent(new CustomEvent('app:focus', {
                    detail: {
                        id: this.id
                    }
                }))
            }
        })
        return lineElement
    }

    resizeLines() {
        this.lastVisibleLine = this.firstVisibleLine + this.maxVisibleLinesOnScreen
        this._reloadLinesForResize()
        this.previousLastVisibleLine = this.lastVisibleLine
    }

    _reloadLinesForResize() {
        if (this.lastVisibleLine < this.previousLastVisibleLine) {
            this._removeAdditionalLines()
        }
        else if (this.lastVisibleLine > this.previousLastVisibleLine) {
            this._buildNeededLines()
        }
    }

    _removeAdditionalLines() {
        for (let index = this.previousLastVisibleLine; index > this.lastVisibleLine; index--) {
            const lineElement = document.getElementById(String(index));
            if (lineElement) {
                const lineNumeration = document.getElementById(`numeration-${index}`)
                lineElement.remove()
                lineNumeration.remove()
            }
        }
    }

    _buildNeededLines() {
        for (let index = this.previousLastVisibleLine; index <= this.lastVisibleLine; index++) {
            const lineElement = document.getElementById(String(index));
            if (lineElement == null) {
                this._buildLineForIndex(index)
            }
        }
    }

    reloadLinesForNewTopOffset(offset) {
        this.firstVisibleLine = Math.floor(offset / this.lineHeightInPixels)
        if (this.firstVisibleLine <= this.textDataStructure.getMaxLines()) {

            this.lastVisibleLine = this.firstVisibleLine + this.maxVisibleLinesOnScreen
            this.reloadDisplayedLines()
            this.previousLastVisibleLine = this.lastVisibleLine
        }
    }

    reloadDisplayedLines() {
        if (this.lastVisibleLine > this.previousLastVisibleLine)
            this._refreshlinesOnScrollingDown()
        else if (this.lastVisibleLine < this.previousLastVisibleLine)
            this._refreshLinesOnScrollingUp()
    }

    _refreshlinesOnScrollingDown() {
        const linesElements = this.lineNumerationElement.childNodes
        linesElements.forEach(lineElement => {
            const linkWithView = String(lineElement.id).replace('numeration-', '')
            const lineId = linkWithView.substring(0, linkWithView.indexOf('-'))
            if (lineId < this.firstVisibleLine) {
                const distance = this.previousLastVisibleLine - lineId
                const newId = this.firstVisibleLine + distance - 1
                if (newId <= this.textDataStructure.getMaxLines()) {
                    this._updateLineNumerationWithNewId(lineElement, newId)
                    this._updateContentForIdWithNewId(lineId, newId)
                }
                else {
                    this._emptyLineNumeration(lineElement, newId)
                    this._emptyLineContent(lineId, newId)
                }
            }
        });
    }

    _updateLineNumerationWithNewId(lineElement, newId) {
        lineElement.setAttribute('id', `numeration-${newId}-${this.id}`)
        lineElement.style = `top:${newId * this.lineHeightInPixels}px;`
        lineElement.textContent = newId + 1
    }

    _updateContentForIdWithNewId(lineId, newId, id) {
        const lineContent = document.getElementById(`${lineId}-${id}`)
        const line = new Line(newId, this.textDataStructure.lines())
        const newInnerHTML = new LineBUilder(line.content)._buildWordsForLine()
        lineContent.innerHTML = newInnerHTML
        lineContent.setAttribute('id', `${newId}-${id}`)
        lineContent.style = `top:${newId * this.lineHeightInPixels}px;`
    }

    _emptyLineNumeration(lineElement, newId) {
        lineElement.setAttribute('id', `numeration-${newId}-${this.id}`)
        lineElement.style = `top:${newId * this.lineHeightInPixels}px; pointer-events: none;`
        lineElement.textContent = ""
    }

    _emptyLineContent(lineId, newId) {
        const lineContent = document.getElementById(`${lineId}-${this.id}`)
        lineContent.innerHTML = ""
        lineContent.setAttribute('id', `${newId}-${this.id}`)
        lineContent.style = `pointer-events: none; top:${newId * this.lineHeightInPixels}px;`
    }

    _refreshLinesOnScrollingUp() {
        const linesElements = this.lineNumerationElement.childNodes
        linesElements.forEach(lineElement => {
            const linkWithView = String(lineElement.id).replace('numeration-', '')
            const lineId = linkWithView.substring(0, linkWithView.indexOf('-'))
            if (lineId >= this.lastVisibleLine) {
                const distance = this.previousLastVisibleLine - lineId
                const newId = this.firstVisibleLine + distance - 1
                this._updateLineNumerationWithNewId(lineElement, newId)
                this._updateContentForIdWithNewId(lineId, newId)
            }
        });
    }

    _reloadLinesOnLoadingNewText(linesElements, id) {
        linesElements.forEach((lineElement, index) => {
            const linkWithView = String(lineElement.id).replace('numeration-', '')
            const lineId = linkWithView.substring(0, linkWithView.indexOf('-'))
            const newId = this.firstVisibleLine + index
            this._updateContentForIdWithNewId(lineId, newId, id)
            this._updateLineNumerationWithNewId(lineElement, newId)
        });
    }
}