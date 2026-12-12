import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js"
import { WindowSection, MousePosition } from "./selectionMechanisms/enums.js"

export default class MousePositionDefiner {
    /**
     * 
     * @param {Number} lineNumerationWidth 
     * @param {Number} menuWidth 
     * @param {HTMLElement} screen 
     * @param {Number} screenHeight 
     * @param {Number} leftOffset
     * @param {Number} textLengthInLines 
     */
    constructor(lineNumerationWidth, menuWidth, screen, screenHeight, leftOffset, textLengthInLines) {
        this.navigationHeight = document.getElementById('navigation').offsetHeight
        this.defaultLeftOffset = lineNumerationWidth + menuWidth
        this.leftOffset = leftOffset + lineNumerationWidth + menuWidth
        this.widthOfScreen = screen.offsetWidth
        this.widthOfUnSelectableAreaOnTheRight = 25
        this.height = screenHeight
        this.textLengthInLines = textLengthInLines
        this.topOffset = this.navigationHeight
        this.windowSectionScrolling = null
        this.mousePosition = null
        this.totalWidthOfScreen = this.leftOffset + this.widthOfScreen
    }

    /**
     * 
     * @param {Number} width 
     */
    updateProportions(width) {
        this.leftOffset = width + this.defaultLeftOffset
    }

    /**
     * 
     * @param {Number} newWidth 
     * @param {Number} newHeight 
     */
    updateScreenSizes(newWidth, newHeight) {
        this.widthOfScreen = newWidth
        this.height = newHeight
        this.totalWidthOfScreen = this.leftOffset + this.widthOfScreen
    }

    /**
     * 
     * @param {Number} width 
     * @param {Number} height 
     */
    fullResize(width, height) {
        this.widthOfScreen = width
        this.height = height
        this.totalWidthOfScreen = this.leftOffset + this.widthOfScreen
    }

    /**
     * @param {MouseEvent} event 
     */
    defineMousePosition(event) {
        this.windowSectionScrolling = WindowSection.CENTRE
        const mouseYPositionBasedOnPage = event.pageY + this.topOffset - this.navigationHeight
        this.mousePosition = this._defineSectionOfTextSelection(event, mouseYPositionBasedOnPage)
        return this.mousePosition
    }

    /**
    * 
    * @param {MouseEvent} event 
    * @param {Number} mouseYPositionBasedOnPage 
    * @returns {String} the position of the mouse
    */
    _defineSectionOfTextSelection(event, mouseYPositionBasedOnPage) {
        const mouseXPosition = event.pageX
        const maxTopOffsetForSelection = calculateTopOffset(this.textLengthInLines)
        const pointWhenBottomBegins = this.height + this.topOffset
        const maxRightMousePositionForCentreTextSelection = this.widthOfScreen - this.widthOfUnSelectableAreaOnTheRight
        if (mouseYPositionBasedOnPage > maxTopOffsetForSelection) {
            return MousePosition.BOTTOM
        }
        else if (mouseYPositionBasedOnPage == 0 && this.windowSectionScrollig == WindowSection.BOTTOM) {
            return MousePosition.BOTTOM
        }
        else if (mouseYPositionBasedOnPage == 0 && this.windowSectionScrollig == WindowSection.TOP) {
            return MousePosition.TOP
        }
        else if (mouseYPositionBasedOnPage > pointWhenBottomBegins || pointWhenBottomBegins - mouseYPositionBasedOnPage <= 12.4) {
            this.windowSectionScrollig = WindowSection.BOTTOM
            return MousePosition.BOTTOM
        }
        else if (mouseYPositionBasedOnPage == this.topOffset && mouseYPositionBasedOnPage == 0) {
            this.windowSectionScrollig = WindowSection.TOP
            return MousePosition.TOP
        }
        else if (mouseYPositionBasedOnPage < this.topOffset && mouseYPositionBasedOnPage != 0) {
            this.windowSectionScrollig = WindowSection.TOP
            return MousePosition.TOP
        }
        else if (mouseXPosition < (this.leftOffset + (75 * 2))) {
            this.windowSectionScrollig = WindowSection.LEFT
            return MousePosition.LEFT
        }
        else if (mouseXPosition > maxRightMousePositionForCentreTextSelection) {
            this.windowSectionScrollig = WindowSection.RIGHT
            return MousePosition.RIGHT
        }
        this.windowSectionScrollig = WindowSection.CENTRE
        return MousePosition.CENTRE
    }
}