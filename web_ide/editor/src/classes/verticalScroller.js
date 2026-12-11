import { BarVerticalHandler } from "./scrollingMechanisms/BarHandler.js"
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js"
import CodeLoader from "./codeLoader.js"

export default class VerticalScroller {
    /**
     * 
     * @param {Number} id 
     * @param {Number} screenHeight 
     * @param {CodeLoader} codeLoader 
     * @param {LoaderHandler} loaderHandler 
     * @param {Number} screenWidth 
     */
    constructor(id, screenHeight, codeLoader, loaderHandler, screenWidth) {
        this.id = id
        console.log(id)
        this.scrollbarAreaElementVertical = document.getElementById(`scrollable-area-vertical-${id}`)
        this.widthOfAllowedAreaForScrolling = this.scrollbarAreaElementVertical.offsetWidth
        this.barElement = document.getElementById(`bar-vertical-${id}`)
        this.barHeight = this.barElement.offsetHeight
        this.codeLoader = codeLoader
        this.screenWidth = screenWidth
        this.isScrolling = false
        this.loaderHandler = loaderHandler
        this.barElement.style = 'top: 0px;'
        this.barVerticalHandler = new BarVerticalHandler(
            screenHeight, this.barHeight, this.barElement
        )
        this.isInUse = false
        this.barElement.addEventListener('mousedown', () => {
            this.isScrolling = true
            this.scrollbarAreaElementVertical.style.pointerEvents = "all"
        })

        window.addEventListener('mousemove', (event) => {
            if (this.isScrolling && this.isInUse) {
                const pixelsOutOfScreenBorder = event.pageX - this.screenWidth
                const isAllowedOutsideOFScreen = pixelsOutOfScreenBorder < this.widthOfAllowedAreaForScrolling && pixelsOutOfScreenBorder >= 0
                const isAllowedInsideOfScreen = pixelsOutOfScreenBorder > this.widthOfAllowedAreaForScrolling * -1 && pixelsOutOfScreenBorder < 0
                if (isAllowedOutsideOFScreen)
                    this._scrollOnBarMovement(event)
                else if (isAllowedInsideOfScreen)
                    this._scrollOnBarMovement(event)
            }
        })

        window.addEventListener('mouseup', () => {
            this.isScrolling = false
            this.scrollbarAreaElementVertical.style.pointerEvents = "none"
        })
    }
    setIsInUse(isInUse) {
        this.isInUse = isInUse
    }

    reload() {
        this.barVerticalHandler.reload()
        this.loaderHandler.reload()
        this.codeLoader.reloadLines(this.loaderHandler.topOffset)
    }

    updateProportions(newHeight, screenWidth) {
        this.screenWidth = screenWidth
        this.barHeight = this.barElement.offsetHeight
        this.barVerticalHandler.updateHeights(newHeight, this.barHeight)
        this.loaderHandler.updateHeights(this.loaderHandler.height, newHeight)
    }

    /**
     * 
     * @param {Number} offset 
     */
    scrollWithOffset(offset) {
        console.log(offset)
        this.loaderHandler.scrollWithOffset(offset)
        const percentage = this.loaderHandler.getPercentageOfScroll()
        console.log(percentage)
        this.barVerticalHandler.scrollBasedOnPercentage(percentage)
        this.codeLoader.updateVisibleLinesOnVerticalScrolling(this.loaderHandler.topOffset)
    }

    /**
     * 
     * @param {MouseEvent} event 
     */
    _scrollOnBarMovement(event) {
        const offset = event.clientY - 35
        this.barVerticalHandler.scrollWithOffset(offset)
        const percentage = this.barVerticalHandler.getPercentageOfScroll()
        this.loaderHandler.scrollWithPercentage(percentage)
        this.codeLoader.updateVisibleLinesOnVerticalScrolling(this.loaderHandler.topOffset)
    }
}