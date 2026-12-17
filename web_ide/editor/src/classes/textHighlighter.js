import MousePositionDefiner from "./mousePositionDefiner.js";
import TextSelector from "./selectionMechanisms/textSelector.js";
import LinesLoader from "./scrollingMechanisms/LinesLoader.js";
import { CaretLeftOffsetDTO } from "./dtos/caretDTOs.js";
import calculateTotalLeftOffsetOfCaretInTheLine from "./calculators/caretLeftOffsetCalculator.js";
import CodePanelScrollerLoader from "./codePanelScrollerLoader.js";
import { MousePosition } from "./selectionMechanisms/enums.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";
import { CustomSelector } from "./CustomSelector.js";
import { getSizes } from "../functions/scrolling.js";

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
     */
    constructor(id, loaderHandler, codePanelScrollerLoader, linesLoader, offsetTop, contentElement, lineNumerationWidth, defaultMenuWidth, screen, screenHeight) {
        this.id = id
        const sizes = getSizes(document.getElementById('workbench'), this.id)
        this.loaderHandler = loaderHandler
        this.codePanelScrollerLoader = codePanelScrollerLoader
        this.placer = document.getElementById(`caret-placer-${id}`)
        this.linesLoader = linesLoader
        this.contentElement = contentElement
        this.leftOffset = sizes.left + lineNumerationWidth
        this.topOffset = screen.offsetTop + 35
        this.customSelector = new CustomSelector(contentElement, id, 0)
        this.mousePositionDefiner = new MousePositionDefiner(id, screenHeight, this.leftOffset, sizes.panelWidth, linesLoader.maxLines)
        this.textSelector = new TextSelector(this.customSelector, offsetTop, this.contentElement, linesLoader.maxLines, id)
        this.mouseYPosition = 0
        this.startingRange = null
        this.endingRange = null
        this.intervalVerticalId = null
        this.intervalHorizontalId = null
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
        this.mouseYPosition = event.pageY - this.topOffset
        this.mousePositionX = event.pageX - this.leftOffset
        const range = document.getSelection().getRangeAt(0)
        if (this.startingRange == null) {
            this._buildStartingRange(range)
        }
        else {
            this._selectText(range, event)
        }
    }

    _buildStartingRange() {
        this.mousePositionDefiner.textLengthInLines = this.linesLoader.maxLines
        this.startingRange = this.customSelector.buildStartingPoint(this.mouseYPosition, this.mousePositionX)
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
        this._removeExistingHighlighter()
        this.textSelector.cleanSelectedText()
    }
}