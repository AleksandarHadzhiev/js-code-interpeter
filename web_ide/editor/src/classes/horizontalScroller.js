import CodeLoader from "./codeLoader.js"
import { BarHorizontalHandler } from "./scrollingMechanisms/BarHandler.js"
import ContentScrollingHandler from "./scrollingMechanisms/ContentScrollingHandler.js"

export default class HorizontalScroller {
    /**
     * @param {Number} screenHeight
     * @param {Number} leftOffset
     * @param {Number} lineContentWidth 
     * @param {Number} lineNumerationWidth 
     * @param {HTMLElement} lineContentElement 
     * @param {Number} id
     */
    constructor(screenHeight, leftOffset, lineContentWidth, lineNumerationWidth, lineContentElement, id) {
        this.id = `${lineContentWidth}:[002]`
        this.screenHeight = screenHeight
        this.scrollbarAreaElement = document.getElementById(`scrollable-area-horizontal-${id}`)
        this.heightOfAllowedAreaForScrolling = this.scrollbarAreaElement.offsetHeight
        this.scrollbarWidth = document.getElementById(`scrollbar-horizontal-${id}`).offsetWidth
        this.barElement = document.getElementById(`bar-horizontal-${id}`)
        this.barWidth = this.barElement.offsetWidth
        this.isScrolling = false
        this.leftOffset = leftOffset
        this.lineContentWidth = lineContentWidth
        this.barHorizontalHandler = new BarHorizontalHandler(
            this.scrollbarWidth, this.barWidth, this.barElement
        )
        this.contentScrollingHandler = new ContentScrollingHandler(
            id,
            lineContentWidth,
            lineNumerationWidth,
            this.scrollbarWidth,
            this.barWidth,
            lineContentElement
        )
        this.isInUse = true
        this.barElement.addEventListener('mousedown', () => {
            this.isScrolling = true
            this.scrollbarAreaElement.style.pointerEvents = "all"
        })

        window.addEventListener('mousemove', (event) => {
            if (this.isScrolling && this.isInUse) {
                const pixelsOutOfScreenBorder = event.pageY - this.screenHeight
                const isAllowedOutsideOFScreen = pixelsOutOfScreenBorder < this.heightOfAllowedAreaForScrolling && pixelsOutOfScreenBorder >= 0
                const isAllowedInsideOfScreen = pixelsOutOfScreenBorder > this.heightOfAllowedAreaForScrolling * -1 && pixelsOutOfScreenBorder < 0
                if (isAllowedOutsideOFScreen)
                    this._scrollOnBarMovement(event)
                else if (isAllowedInsideOfScreen)
                    this._scrollOnBarMovement(event)
            }
        })

        window.addEventListener('mouseup', () => {
            this.isScrolling = false
            this.scrollbarAreaElement.style.pointerEvents = "none"
        })
    }

    setIsInUse(isInUse) {
        this.isInUse = isInUse
    }

    reload() {
        this.contentScrollingHandler.reload()
        this.barHorizontalHandler.reload()
    }

    /**
     * 
     * @param {Number} screenHeight 
     * @param {Number} leftOffset 
     * @param {Number} codePanelWidth 
     * @param {Number} lineContentWidth 
     */
    updateProportions(screenHeight, leftOffset, codePanelWidth, lineContentWidth) {
        this.leftOffset = leftOffset
        this.scrollbarWidth = codePanelWidth
        this.lineContentWidth = lineContentWidth
        this.barHorizontalHandler.updateWidths(this.scrollbarWidth, this.barWidth)
        const percentage = this.barHorizontalHandler.getPercentageOfScroll()
        this.contentScrollingHandler.scrollWithPercentage(percentage)
        this.contentScrollingHandler.updateMinLeftOffset(codePanelWidth, this.lineContentWidth)
        this.screenHeight = screenHeight
    }

    /**
     * 
     * @param {Number} deltaX 
     */
    scroll(deltaX) {
        this.contentScrollingHandler.scrollWithOffset(deltaX)
        const percentage = this.contentScrollingHandler.getPerentageOfScroll()
        this.barHorizontalHandler.scrollBasedOnPercentage(percentage)
    }

    /**
     * 
     * @param {Number} newWidth 
     */
    updateLineContentWidth(newWidth) {
        this.lineContentWidth = newWidth
        this.contentScrollingHandler.updateMaxLeftOffset(this.scrollbarWidth, newWidth)
    }

    /**
     * 
     * @param {MouseEvent} event 
     */
    _scrollOnBarMovement(event) {
        const offset = event.clientX - 75 - this.leftOffset
        this.barHorizontalHandler.scrollWithOffset(offset)
        const percentage = this.barHorizontalHandler.getPercentageOfScroll()
        this.contentScrollingHandler.scrollWithPercentage(percentage)
    }
}