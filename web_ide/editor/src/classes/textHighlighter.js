import MousePositionDefiner from "./mousePositionDefiner.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import TextSelector from "./selectionMechanisms/textSelector.js";
import LinesLoader from "./scrollingMechanisms/LinesLoader.js";
import { CaretLeftOffsetDTO } from "./dtos/caretDTOs.js";
import calculateTotalLeftOffsetOfCaretInTheLine from "./calculators/caretLeftOffsetCalculator.js";
import CodePanelScrollerLoader from "./codePanelScrollerLoader.js";
import { MousePosition } from "./selectionMechanisms/enums.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";
import ContentScrollingHandler from "./scrollingMechanisms/ContentScrollingHandler.js";

export default class TextHighlighter {
    /**
     * @param {Number} id 
     * @param {LoaderHandler} loaderHandler 
     * @param {CodePanelScrollerLoader} codePanelScrollerLoader 
     * @param {LinesLoader} linesLoader 
     * @param {Number} offsetTop
     * @param {HTMLElement} contentElement  
     * @param {Number} lineNumerationWidth 
     * @param {Number} defaultMenuWidth 
     * @param {HTMLElement} screen
     * @param {Number} screenHeight
     * @param {ResizeDraggerObserver} resizeDraggerObserver 
     * @param {ScreenResizerObserver} screenResizerObserver 
     */
    constructor(id, loaderHandler, codePanelScrollerLoader, linesLoader, offsetTop, contentElement, lineNumerationWidth, defaultMenuWidth, screen, screenHeight, resizeDraggerObserver, screenResizerObserver) {
        this.id = id
        this.loaderHandler = loaderHandler
        this.codePanelScrollerLoader = codePanelScrollerLoader
        this.placer = document.getElementById(`caret-placer-${id}`)
        this.linesLoader = linesLoader
        this.contentElement = contentElement
        this.leftOffset = contentElement.offsetLeft
        this.mousePositionDefiner = new MousePositionDefiner(id, lineNumerationWidth, defaultMenuWidth, screen, screenHeight, this.leftOffset, linesLoader.maxLines)
        this.textSelector = new TextSelector(offsetTop, this.contentElement, linesLoader.maxLines, id)
        this.mouseYPosition = 0
        this.startingRange = null
        this.endingRange = null
        this.intervalVerticalId = null
        this.intervalHorizontalId = null
        resizeDraggerObserver.addResizeListener(this.mousePositionDefiner)
        screenResizerObserver.addScreenResizeListener(this.mousePositionDefiner)
    }

    cleanUpAfterMouseRelease() {
        this.startingRange = null
        this.endingRange = null
        this._clearIntervals()
    }

    _clearIntervals() {
        clearInterval(this.intervalVerticalId)
        clearInterval(this.intervalHorizontalId)
        this.intervalVerticalId = null
        this.intervalHorizontalId = null
    }

    /**
     * @param {MouseEvent} event 
     */
    highlightText(event) {
        this.contentScrollingHandler = this.codePanelScrollerLoader.codePanelScroller.horizontalScroller.contentScrollingHandler
        this.mouseYPosition = event.pageY
        const range = document.getSelection().getRangeAt(0)
        if (this.startingRange == null) {
            this._buildStartingRange(range)
        }
        else {
            this._selectText(range, event)
        }
    }

    /**
     * 
     * @param {Range} range 
     */
    _buildStartingRange(range) {
        this.mousePositionDefiner.textLengthInLines = this.linesLoader.maxLines
        this.startingRange = range
        const leftOffsetDTO = new CaretLeftOffsetDTO(range.endContainer.parentElement, range.endContainer.parentElement.offsetLeft, range.endOffset)
        const offset = calculateTotalLeftOffsetOfCaretInTheLine(leftOffsetDTO, this.contentElement)
        const id = range.startContainer.parentElement.parentElement.id
        const topOffset = range.startContainer.parentElement.parentElement.offsetTop
        this.startingRange = {
            lineId: Number(id.substring(0, id.indexOf("-"))),
            topOffset: topOffset,
            leftOffset: offset,
            fullText: range.startContainer.parentElement.parentElement.textContent
        }
        this.textSelector.setStartingPoint(this.startingRange)
    }

    _buildMarker() {
        this._removeExistingHighlighter()
        const newMarker = document.createElement('div')
        newMarker.classList.add('marker')
        newMarker.setAttribute('id', `marker-${this.id}`)
        this.placer.prepend(newMarker)
    }

    _removeExistingHighlighter() {
        const markerElement = document.getElementById(`marker-${this.id}`)
        if (markerElement)
            markerElement.remove()
    }

    /**
     * 
     * @param {Range} range 
     * @param {Event} event 
     */
    _selectText(range, event) {
        this.endingRange = range
        this.textSelector.setEndingRange(range)
        const mousePosition = this.mousePositionDefiner.defineMousePosition(event)
        this.textSelector.loaderOffset = this.codePanelScrollerLoader.codePanelScroller.loaderHandler.topOffset
        if (mousePosition == MousePosition.BOTTOM || mousePosition == MousePosition.TOP) {
            this._verticalScrollingOnTextSelection(mousePosition, event)
        }
        else if (mousePosition == MousePosition.LEFT || mousePosition == MousePosition.RIGHT) {
            this._horizontalScrollingOnTextSelection(mousePosition, event)
        }
        else {
            this._clearIntervals()
            this._buildMarker()
            this.textSelector.selectText(
                this.id,
                this.mouseYPosition,
                this.linesLoader.firstVisibleLine,
                this.linesLoader.lastVisibleLine,
                mousePosition,
                event,
                this.mousePositionDefiner.leftOffset,
                this.linesLoader.maxLines
            )
        }
    }

    /**
     * 
     * @param {String} mousePosition 
     * @param {MouseEvent} event 
     */
    _verticalScrollingOnTextSelection(mousePosition, event) {
        clearInterval(this.intervalHorizontalId)
        this.intervalHorizontalId = null
        if (this.intervalVerticalId) return
        this.intervalVerticalId = setInterval(() => {
            if (mousePosition == MousePosition.BOTTOM)
                this.codePanelScrollerLoader.codePanelScroller.verticalScroller.scrollWithOffset(25)
            if (mousePosition == MousePosition.TOP)
                this.codePanelScrollerLoader.codePanelScroller.verticalScroller.scrollWithOffset(-25)
            this._buildMarker()
            this.textSelector.selectText(
                this.id,
                this.mouseYPosition,
                this.linesLoader.firstVisibleLine,
                this.linesLoader.lastVisibleLine,
                mousePosition,
                event,
                this.mousePositionDefiner.leftOffset,
                this.linesLoader.maxLines
            )
            if (this.loaderHandler.topOffset >= this.loaderHandler.maxTopOffset ||
                this.loaderHandler.topOffset <= this.loaderHandler.minTopOffset
            ) {
                clearInterval(this.intervalVerticalId)
                this.intervalVerticalId = null
            }
        }, 50)
    }

    /**
     * 
     * @param {String} mousePosition 
     * @param {MouseEvent} event 
     */
    _horizontalScrollingOnTextSelection(mousePosition, event) {
        clearInterval(this.intervalVerticalId)
        this.intervalVerticalId = null
        if (this.intervalHorizontalId) return
        this.intervalHorizontalId = setInterval(() => {
            if (mousePosition == MousePosition.LEFT)
                this.codePanelScrollerLoader.codePanelScroller.horizontalScroller.scroll(-25)
            else
                this.codePanelScrollerLoader.codePanelScroller.horizontalScroller.scroll(25)
            this._buildMarker()
            this.textSelector.selectText(
                this.id,
                this.mouseYPosition,
                this.linesLoader.firstVisibleLine,
                this.linesLoader.lastVisibleLine,
                mousePosition,
                event,
                this.mousePositionDefiner.leftOffset,
                this.linesLoader.maxLines
            )
            if (this.contentScrollingHandler.leftOffset >= this.contentScrollingHandler.maxLeftOffset ||
                this.contentScrollingHandler.leftOffset <= this.contentScrollingHandler.minLeftOffset
            ) {
                clearInterval(this.intervalHorizontalId)
                this.intervalHorizontalId = null
            }
        }, 50)
    }

    /**
     * 
     * @param {Number} firstLine 
     * @param {Number} lastLine 
     * @param {String} fullText 
     */
    highlightFullText(firstLine, lastLine, fullText) {
        this._buildMarker()
        this.textSelector.selectWholeText(firstLine, lastLine, fullText)
    }

    displaySelectedText() {
        if (this.textSelector.highlighter.startingPoint != null) {
            this._buildMarker()
            const markerElement = document.getElementById(`marker-${this.id}`)
            if (markerElement)
                this.textSelector.display(this.linesLoader.firstVisibleLine, this.linesLoader.lastVisibleLine)
        }
        else {
            this._removeExistingHighlighter()
        }
    }

    cleanSelectedText() {
        const marker = document.getElementById(`marker-${this.id}`)
        this._removeExistingHighlighter()
        this.textSelector.cleanSelectedText()
    }
}