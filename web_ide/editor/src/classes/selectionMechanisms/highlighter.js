import CustomContentMarker from "./custonContentMarker.js"
import { StartingPoint } from "../dtos/caretDTOs.js"
import { CaretLeftOffsetDTO } from "../dtos/caretDTOs.js"
import calculateTotalLeftOffsetOfCaretInTheLine from "../calculators/caretLeftOffsetCalculator.js"
import calculateWidthForText from "../calculators/widthOfTextCalculator.js"
import { calculateTopOffset } from "../calculators/calculateTopOffsetForLine.js"
import turnWidthToIndexForText from "../calculators/offsetToTextCalculator.js"

const Operation = {
    ADD: "+",
    SUBSTRACT: "-"
}

const StartingPointVisibility = {
    VISIBLE: "VISIBLE",
    EARLIER_ROW_THAN_FIRST_VISIBLE_ON_THE_SCREEN: "EARLIER_ROW_THAN_FIRST_VISIBLE_ON_THE_SCREEN",
    LAIER_ROW_THAN_LAST_VISIBLE_ON_THE_SCREEN: "LAIER_ROW_THAN_LAST_VISIBLE_ON_THE_SCREEN"
}

export default class Highlighter {
    /**
     * 
     * @param {HTMLElement} contentElement 
     * @param {Number} id 
     */
    constructor(contentElement, id) {
        this.startingPoint = null
        this.endingRange = null
        this.endingPoint = null
        this.customMarker = new CustomContentMarker(contentElement, id)
        this.contentElement = contentElement
        this.lineHeight = 28.8
        this.id = id
    }

    /**
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     * @param {Array} lines 
     */
    selectWholeText(firstVisibleLine, lastVisibleLine, lines) {
        const lineOfStartingPoint = 0
        const lineOfReleasingPoint = lines.length - 1
        let topOffset = 0
        let leftOffset = 0
        let width = calculateWidthForText(this.contentElement, lines[lineOfStartingPoint])
        this.startingPoint = new StartingPoint(this.id, lineOfStartingPoint, topOffset, leftOffset, lines[lineOfStartingPoint])
        topOffset = calculateTopOffset(lineOfReleasingPoint)
        width = calculateWidthForText(this.contentElement, lines[lineOfReleasingPoint])
        this.endingPoint = new StartingPoint(this.id, lineOfReleasingPoint, topOffset, leftOffset, lines[lineOfReleasingPoint])
        this.customMarker.buildForWholeTextSelection(firstVisibleLine, lastVisibleLine, lines)
    }

    /**
     * 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     */
    display(firstVisibleLine, lastVisibleLine) {
        this.customMarker.display(firstVisibleLine, lastVisibleLine)
    }

    cleanSelectedText() {
        this.startingPoint = null
        this.endingPoint = null
    }

    /**
     * @param {StartingPoint} point 
     */
    setStartingPoint(point) {
        this.startingPoint = point
    }

    /**
     * @param {Range} range 
     */
    setEndingRangeBasedOnRange(range) {
        this.endingRange = range
    }

    /**
     * @param {Number} mouseYPositionBasedOnPage 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     */
    highlightForLeftScreenSection(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine) {
        this.endingPoint = this._buildReleasePoint(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine)
        this.customMarker.updatePoints(this.startingPoint, this.endingPoint)
        this.customMarker.buildForLeftSection(firstVisibleLine, lastVisibleLine)
    }

    /**
     * 
     * @param {Number} mouseYPositionBasedOnPage 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     * @param {Number} lastTextLine 
     * @returns {Range}
     */
    _buildReleasePoint(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine, lastTextLine) {
        let endingPoint = null
        if (lastVisibleLine > lastTextLine) {
            const lineElement = document.getElementById(`${lastTextLine}-${this.id}`)
            endingPoint = new StartingPoint(this.id,
                lastTextLine,
                Number(lineElement.offsetTop),
                0,
                lineElement.textContent
            )
        }
        else {
            let lineElementBasedOnMouuse = this._buildLineForMousePositionOnY(mouseYPositionBasedOnPage, lastVisibleLine, firstVisibleLine)
            const link = lineElementBasedOnMouuse.id
            const lineId = link.substring(0, link.indexOf('-'))
            endingPoint = new StartingPoint(this.id,
                Number(lineId),
                Number(lineElementBasedOnMouuse.offsetTop),
                0,
                lineElementBasedOnMouuse.textContent
            )
        }
        return endingPoint
    }

    _buildLineForMousePositionOnY(mouseYPositionBasedOnPage, lastVisibleLine, firstVisibleLine) {
        const y = mouseYPositionBasedOnPage
        let rowBasedOnMouseYPosition = Math.floor(y / this.lineHeight)
        let lineElementBasedOnMouuse = document.getElementById(`${rowBasedOnMouseYPosition}-${this.id}`)
        while (lineElementBasedOnMouuse == null) {
            if (rowBasedOnMouseYPosition >= lastVisibleLine) {
                rowBasedOnMouseYPosition -= 1
            }
            else if (rowBasedOnMouseYPosition <= firstVisibleLine) {
                rowBasedOnMouseYPosition += 1
            }
            else { console.log("EDGE CASE") }
            lineElementBasedOnMouuse = document.getElementById(`${rowBasedOnMouseYPosition}-${this.id}`)
        }
        return lineElementBasedOnMouuse
    }

    /**
     * @param {Number} mouseYPositionBasedOnPage 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     */
    highlightForTopScreenSection(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine) {
        this.endingPoint = this._buildReleasePoint(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine)
        this.customMarker.updatePoints(this.startingPoint, this.endingPoint)
        this.customMarker.buildForTopSection(firstVisibleLine, lastVisibleLine)
    }

    /**
     * @param {Number} mouseYPositionBasedOnPage 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     * @param {Number} lastTextLine
     */
    highlightForBottomScreenSection(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine, lastTextLine) {
        this.endingPoint = this._buildReleasePoint(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine, lastTextLine)
        this.customMarker.updatePoints(this.startingPoint, this.endingPoint)
        this.customMarker.buildForBottomSection(firstVisibleLine, lastVisibleLine, lastTextLine)
    }

    /**
     * @param {Number} mouseYPositionBasedOnPage 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     */
    highlightForRightScreenSection(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine) {
        this.endingPoint = this._buildReleasePoint(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine)
        this.customMarker.updatePoints(this.startingPoint, this.endingPoint)
        this.customMarker.buildForRightSection(firstVisibleLine, lastVisibleLine)
    }

    highlightForMouseInEditorSection(mouseYPositionBasedOnPage, firstVisibleLine, lastVisibleLine, mouseXPosition) {
        this.endingPoint = this._buildReleasePointForMouseInEditorSection(mouseYPositionBasedOnPage, mouseXPosition)
        if (this.endingPoint != null) {
            this.customMarker.updatePoints(this.startingPoint, this.endingPoint)
            this.customMarker.buildForMouseInEditorSection(firstVisibleLine, lastVisibleLine)
        }
    }

    _buildReleasePointForMouseInEditorSection(mouseYPositionBasedOnPage, mouseXPosition) {
        let endingPoint = null
        console.log('X',)
        console.log('Y', mouseYPositionBasedOnPage)
        let lineForEndContainer = this._getLineForContainer(this.endingRange.endContainer)
        let lineForStartContainer = this._getLineForContainer(this.endingRange.startContainer)
        console.log(lineForEndContainer)
        console.log(lineForStartContainer)
        let startLineId = Number(lineForStartContainer.id.substring(0, lineForStartContainer.id.indexOf('-')))
        let endLineId = Number(lineForEndContainer.id.substring(0, lineForEndContainer.id.indexOf('-')))
        console.log(startLineId)
        console.log(endLineId)
        if (startLineId != endLineId) {
            const lineId = Math.floor(mouseYPositionBasedOnPage / 28.8)
            const top = lineId == startLineId ? lineForStartContainer.offsetTop : lineForEndContainer.offsetTop
            const text = lineId == startLineId ? lineForStartContainer.textContent : lineForEndContainer.textContent
            const fullWidht = calculateWidthForText(this.contentElement, text)
            const index = turnWidthToIndexForText(mouseXPosition, fullWidht, text.length)
            console.log(index)
            console.log(lineId)
            const substract = text.substring(0, index)
            const leftOffset = calculateWidthForText(this.contentElement, substract)
            endingPoint = new StartingPoint(
                this.id, lineId,
                top, leftOffset,
                text
            )
        }
        return endingPoint
        // let isSelectable = true
        // if (this._isSpecialcCaseStartingFromEmptySpace(commonContainer)) {
        //     return this._handleSpecialCaseStartingFromEmptySpace(lineForEndContainer, mouseYPositionBasedOnPage)
        // }
        // else if (this._isSpecialCaseFromContentToEmptySpace(commonContainer)) {
        //     return this._handleEmptySpacePointCreation(mouseYPositionBasedOnPage)
        // }
        // if (isSelectable) {
        //     console.log("HERE")
        //     // this.endingRange.endContainer can be a lot of things - it can be the text and it can be the line
        //     const endContainerPoint = this._buildPointBasedOnContainerAndOffset(this.endingRange.endContainer, this.endingRange.endOffset)
        //     const startContainerPoint = this._buildPointBasedOnContainerAndOffset(this.endingRange.startContainer, this.endingRange.startOffset)
        //     console.log(endContainerPoint)
        //     console.log(startContainerPoint)
        //     const distanceBetweenMouseLineIdAndIdOfEndLine = mouseYPositionBasedOnPage > endContainerPoint.topOffset ? mouseYPositionBasedOnPage - endContainerPoint.topOffset : endContainerPoint.topOffset - mouseYPositionBasedOnPage
        //     const distanceBetweenMouseLineIdAndIdOfStartLine = mouseYPositionBasedOnPage > startContainerPoint.topOffset ? mouseYPositionBasedOnPage - startContainerPoint.topOffset : startContainerPoint.topOffset - mouseYPositionBasedOnPage
        //     if (startLineId < endLineId && this.startingPoint.lineId == endLineId) {
        //         endingPoint = startContainerPoint
        //     }
        //     else if (distanceBetweenMouseLineIdAndIdOfEndLine < distanceBetweenMouseLineIdAndIdOfStartLine) {
        //         endingPoint = endContainerPoint
        //     }
        //     else if (distanceBetweenMouseLineIdAndIdOfEndLine > distanceBetweenMouseLineIdAndIdOfStartLine) {
        //         endingPoint = startContainerPoint
        //     }
        //     else {
        //         if (endContainerPoint.leftOffset != this.startingPoint.leftOffset)
        //             endingPoint = endContainerPoint
        //         else endingPoint = startContainerPoint
        //     }
        // }
        // return endingPoint
    }

    /**
     * 
     * @param {Node} container 
     * @returns {HTMLElement}
     */
    _getLineForContainer(container) {
        if (this._isLine(container)) return container
        container = container.parentElement
        if (this._isLine(container)) return container
        return container.parentElement
    }

    /**
     * 
     * @param {Node} element 
     * @returns {Boolean}
     */
    _isLine(element) {
        console.log(element.nodeType)
        return element.nodeType != 3 && element.classList.contains('line')
    }

    /**
     * 
     * @param {HTMLElement} commonContainer 
     * @returns {Boolean} true if special case and false if not
     */
    _isSpecialcCaseStartingFromEmptySpace(commonContainer) {
        if (this.startingPoint.fullText.trim() == "") return true
        if (!commonContainer.id || !this.endingRange.startContainer.id) return false
        if (commonContainer.id.includes('content') && this.endingRange.startContainer.id.includes('line-selector'))
            return true
        else if (commonContainer.id.includes('line-selector'))
            return true
        else if (commonContainer.id.includes('content') && this.endingRange.startContainer.id.includes('container') && this.endingRange.endContainer.id.includes('container'))
            return true
        return false
    }

    /**
     * 
     * @param {HTMLElement} endingLine 
     * @param {Number} mouseYPositionBasedOnPage
     * @returns 
     */
    _handleSpecialCaseStartingFromEmptySpace(endingLine, mouseYPositionBasedOnPage) {
        const id = String(endingLine.id)
        const lineNumber = id.substring(0, id.indexOf('-'))
        if (endingLine != null && isNaN(Number(lineNumber)) == false)
            return this._buildPointBasedOnContainerAndOffset(this.endingRange.endContainer, this.endingRange.endOffset)
        else {
            return this._handleEmptySpacePointCreation(mouseYPositionBasedOnPage)
        }
    }

    /**
     * 
     * @param {Number} mouseYPositionBasedOnPage 
     */
    _handleEmptySpacePointCreation(mouseYPositionBasedOnPage) {
        const lineId = Math.floor(mouseYPositionBasedOnPage / this.lineHeight)
        const line = document.getElementById(`${lineId}-${this.id}`)
        if (line) {
            const topOffset = line.offsetTop
            const width = calculateWidthForText(this.contentElement, line.textContent)
            return new StartingPoint(this.id,
                lineId, topOffset, width, line.textContent
            )
        }
    }

    /**
     * 
     * @param {HTMLElement} commonContainer 
     * @returns {Boolean} true if special case and false if not
     */
    _isSpecialCaseFromContentToEmptySpace(commonContainer) {
        if (this._lastSelectedLineIsEmpty(commonContainer)) return true
        return false
    }

    /**
     * 
     * @param {HTMLElement} commonContainer 
     * @returns {Boolean}
     */
    _lastSelectedLineIsEmpty(commonContainer) {
        return this._commonContainerIsAnElementWithId(commonContainer) && this._isAnEmptyLine()
    }

    _isAnEmptyLine() {
        const text = this.endingRange.endContainer.textContent.trim()
        return text === ""
    }

    /**
     * 
     * @param {HTMLElement} commonContainer 
     * @returns {Boolean}
     */
    _commonContainerIsAnElementWithId(commonContainer) {
        return commonContainer.id && commonContainer.id.includes('line-content-parent')
    }

    /**
     * 
     * @param {HTMLElement} container 
     * @param {Number} offset 
     * @returns {StartingPoint}
     */
    _buildPointBasedOnContainerAndOffset(container, offset) {
        let leftOffsetDTO = new CaretLeftOffsetDTO(container.parentElement, container.parentElement.offsetLeft, offset)
        let id = container.parentElement.parentElement.id
        let topOffset = container.parentElement.parentElement.offsetTop
        let fullText = container.parentElement.parentElement.textContent
        if (isNaN(container.id) == false) {
            leftOffsetDTO = new CaretLeftOffsetDTO(container, 0, offset)
            id = container.id
            topOffset = container.offsetTop
            fullText = container.textContent
        }
        id = Number(id.substring(0, id.indexOf('-')))
        const leftOffset = calculateTotalLeftOffsetOfCaretInTheLine(leftOffsetDTO, this.contentElement)
        return new StartingPoint(this.id, Number(id), topOffset, leftOffset, fullText)
    }

    /**
     * 
     * @param {Number} firstVisibleLine 
     * @param {Number} lastVisibleLine 
     * @returns {String}
     */
    _getStartingPointLinePositionBasedOnVisibleLines(firstVisibleLine, lastVisibleLine) {
        const idOfLineOfStartingPoint = this.startingPoint.lineId
        if (idOfLineOfStartingPoint >= firstVisibleLine && idOfLineOfStartingPoint < lastVisibleLine) {
            return StartingPointVisibility.VISIBLE
        }
        else if (idOfLineOfStartingPoint < firstVisibleLine) {
            return StartingPointVisibility.EARLIER_ROW_THAN_FIRST_VISIBLE_ON_THE_SCREEN
        }
        else if (idOfLineOfStartingPoint >= lastVisibleLine) {
            return StartingPointVisibility.LAIER_ROW_THAN_LAST_VISIBLE_ON_THE_SCREEN
        }
        else {
            alert("THIS IS A BUG")
        }
    }

    _getElementForVisibleLineAndOperationToExecute(visibleLine, operation) {
        let elementForVisibleLine = document.getElementById(`${visibleLine}-${this.id}`)
        while (elementForVisibleLine == null) {
            visibleLine = operation == Operation.ADD ? visibleLine + 1 : visibleLine - 1
            elementForVisibleLine = document.getElementById(`${visibleLine}-${this.id}`)
        }
        return elementForVisibleLine
    }
}