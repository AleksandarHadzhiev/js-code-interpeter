import CodeLoader from "./codeLoader.js"
import { BarHorizontalHandler } from "./scrollingMechanisms/BarHandler.js"
import ContentScrollingHandler from "./scrollingMechanisms/ContentScrollingHandler.js"

export default class HorizontalScroller {
    /**
     * @param {Number} leftOffset
     * @param {Number} lineContentWidth 
     * @param {Number} lineNumerationWidth 
     * @param {HTMLElement} lineContentElement 
     */
    constructor(leftOffset, lineContentWidth, lineNumerationWidth, lineContentElement) {
        this.scrollbarAreaElement = document.getElementById('scrollable-area-horizontal')
        this.scrollbarWidth = document.getElementById('scrollbar-horizontal').offsetWidth
        this.barElement = document.getElementById('bar-horizontal')
        this.barWidth = this.barElement.offsetWidth
        this.isScrolling = false
        this.leftOffset = leftOffset
        this.lineContentWidth = lineContentWidth
        this.barHorizontalHandler = new BarHorizontalHandler(
            this.scrollbarWidth, this.barWidth, this.barElement
        )
        this.contentScrollingHandler = new ContentScrollingHandler(
            lineContentWidth,
            lineNumerationWidth,
            this.scrollbarWidth,
            this.barWidth,
            lineContentElement
        )
    }

    /**
     * 
     * @param {Number} leftOffset 
     * @param {Number} codePanelWidth 
     */
    updateProportions(leftOffset, codePanelWidth, lineContentWidth) {
        this.leftOffset = leftOffset
        this.scrollbarWidth = codePanelWidth
        this.lineContentWidth = lineContentWidth
        this.barHorizontalHandler.updateWidths(this.scrollbarWidth, this.barWidth)
        this.contentScrollingHandler.updateMinLeftOffset(codePanelWidth, this.lineContentWidth)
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
}