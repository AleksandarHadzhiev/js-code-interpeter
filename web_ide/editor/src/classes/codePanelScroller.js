import CodeLoader from "./codeLoader.js"
import OffsetCalculator from "./scrollingMechanisms/OffsetCalculator.js"
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js"
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js"
import VerticalScroller from "./verticalScroller.js"
import HorizontalScroller from "./horizontalScroller.js"

export default class CodePanelScroller {
    /**
     * @param {Number} id
     * @param {CodeLoader} codeLoader
     * @param {LoaderHandler} loaderHandler
     * @param {Number} lineNumerationWidth
     * @param {LoaderElementResizeObserver} loaderElementResizeObserver
     * @param {HTMLElement} lineContentElement
     */
    constructor(id,
        codeLoader, loaderHandler, lineNumerationWidth,
        loaderElementResizeObserver,
        lineContentElement) {
        this.id = id
        this.loaderHandler = loaderHandler
        this.codeLoader = codeLoader
        this.lineContentElement = lineContentElement
        this.offsetCalculator = new OffsetCalculator()
        this.verticalScroller = null
        this.horizontalScroller = null
        this.lineNumerationWidth = lineNumerationWidth
        this.isInUse = false
        this.loaderElementResizeObserver = loaderElementResizeObserver
        window.addEventListener('wheel', (event) => {
            if (this.isInUse) {
                if (event.deltaY != -0)
                    this._scrollVertical(event)
                else this._scrollHorizontal(event)
            }
        })
    }

    /**
     * 
     * @param {Boolean} isInUse 
     */
    setIsInUse(isInUse) {
        this.isInUse = isInUse
        if (this.verticalScroller)
            this.verticalScroller.setIsInUse(isInUse)
        if (this.horizontalScroller)
            this.horizontalScroller.setIsInUse(isInUse)
    }

    reloadHorizontalPositioning() {
        if (this.horizontalScroller) {
            this.horizontalScroller.reload()
        }
    }

    reloadVerticalPositioning() {
        if (this.verticalScroller) {
            this.verticalScroller.reload()
        }
    }

    updateProportions(leftOffset, codePanelWidth, lineContentWidth, screenHeight) {
        if (this.horizontalScroller)
            this.horizontalScroller.updateProportions(screenHeight, leftOffset, codePanelWidth, lineContentWidth)
        else {
            this.setHorizontalScroller(screenHeight, codePanelWidth, lineContentWidth, leftOffset)
        }
    }

    updateHeightForVerticalScroller(newHeight, width) {
        if (this.verticalScroller)
            this.verticalScroller.updateProportions(newHeight, width)
        else {
            this.setVerticalScroller(newHeight, width)
        }
    }

    /**
     * 
     * @param {Number} screenHeight 
     * @param {Number} screenWidth 
     */
    setVerticalScroller(screenHeight, screenWidth) {
        this.verticalScroller = new VerticalScroller(
            this.id, screenHeight, this.codeLoader, this.loaderHandler, screenWidth
        )
    }

    setHorizontalScroller(screenHeight, screenWidth, lineContentWidth, leftOffset) {
        this.horizontalScroller = new HorizontalScroller(
            screenHeight,
            leftOffset,
            lineContentWidth,
            this.lineNumerationWidth,
            this.lineContentElement,
            this.id
        )
    }

    setVerticalToNull() {
        this.verticalScroller = null
    }

    setHorizontalToNull() {
        this.horizontalScroller = null
    }

    /**
     * @param {WheelEvent} event 
     */
    _scrollVertical(event) {
        if (this.verticalScroller) {
            const offset = this.offsetCalculator.calculateOffsetBasedOnDeltaYOfMouseEvent(event.deltaY)
            this.verticalScroller.scrollWithOffset(offset)
        }
    }

    /**
     * @param {WheelEvent} event 
     */
    _scrollHorizontal(event) {
        if (this.horizontalScroller) {
            this.horizontalScroller.scroll(event.deltaX)
        }
    }
}