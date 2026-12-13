import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js"
import { WindowSection, MousePosition } from "./selectionMechanisms/enums.js"
import { getSizes } from "../functions/scrolling.js"

export default class MousePositionDefiner {
    /**
     * 
     * @param {Number} id 
     * @param {Number} lineNumerationWidth 
     * @param {Number} menuWidth 
     * @param {HTMLElement} screen 
     * @param {Number} screenHeight 
     * @param {Number} leftOffset
     * @param {Number} textLengthInLines 
     */
    constructor(id, lineNumerationWidth, menuWidth, screen, screenHeight, leftOffset, textLengthInLines) {
        this.id = id
        const sizes = getSizes(document.getElementById('workbench'), this.id)
        this.leftOffset = sizes.left
        this.widthOfScreen = sizes.panelWidth
        this.navigationHeight = document.getElementById('navigation').offsetHeight
        this.widthOfUnSelectableAreaOnTheRight = 25
        this.height = screenHeight
        this.textLengthInLines = textLengthInLines
        this.topOffset = this.navigationHeight
        this.windowSectionScrolling = null
        this.mousePosition = null
        this.totalWidthOfScreen = this.leftOffset + this.widthOfScreen
        this.right = this.leftOffset + this.widthOfScreen
    }

    /**
     * 
     * @param {Number} width 
     */
    updateProportions(width) {
        const sizes = getSizes(document.getElementById('workbench'), this.id)
        console.log(sizes)
        this.leftOffset = sizes.left
        this.widthOfScreen = sizes.panelWidth
        this.right = this.leftOffset + this.widthOfScreen
    }

    /**
     * 
     * @param {Number} newWidth 
     * @param {Number} newHeight 
     */
    updateScreenSizes(newWidth, newHeight) {
        const sizes = getSizes(document.getElementById('workbench'), this.id)
        this.leftOffset = sizes.left
        this.widthOfScreen = sizes.panelWidth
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
        const maxRightMousePositionForCentreTextSelection = this.right - this.widthOfUnSelectableAreaOnTheRight
        if (mouseYPositionBasedOnPage > maxTopOffsetForSelection) {
            return MousePosition.BOTTOM
        }
        else if (mouseYPositionBasedOnPage == 0 && this.windowSectionScrollig == WindowSection.BOTTOM) {
            return MousePosition.BOTTOM
        }
        else if (mouseYPositionBasedOnPage == 0 && this.windowSectionScrollig == WindowSection.TOP) {
            return MousePosition.TOP
        }
        else if (mouseYPositionBasedOnPage > pointWhenBottomBegins || pointWhenBottomBegins - mouseYPositionBasedOnPage <= 30) {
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
        else if (mouseXPosition < (this.leftOffset + 75)) {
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