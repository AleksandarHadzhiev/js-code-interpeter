import LinesLoader from "./scrollingMechanisms/LinesLoader.js";
import ContentPicker from './contentPicker.js'
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js";
import calculateWidthForText from "./calculators/widthOfTextCalculator.js";
import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";

export default class CodeLoader {
    /**
     * @param {HTMLElement} screen 
     * @param {Number} screenHeight 
     * @param {LoaderElementResizeObserver} loaderElementResizeObserver
     * @param {HTMLElement} lineNumerationElement
     * @param {HTMLElement} lineContentElement   
     * @param {LineContentElementResizeObseever} lineElementResizeObserver
     */
    constructor(screen, screenHeight, loaderElementResizeObserver, lineNumerationElement, lineContentElement, lineElementResizeObserver) {
        this.lineNumerationElement = lineNumerationElement
        this.lineContentElement = lineContentElement
        this.height = 0
        this.contentPicker = new ContentPicker()
        this.minLineHeight = 28.8
        this.loaderElementResizeObserver = loaderElementResizeObserver
        this.maxVisibileLinesOnScreen = Math.round(screenHeight / this.minLineHeight)
        this.linesLoader = new LinesLoader(this.maxVisibileLinesOnScreen, this.minLineHeight, this.lineContentElement, this.lineNumerationElement)
        this.bufferZoneForLineContent = 150
        this.lineElementResizeObserver = lineElementResizeObserver
        this.codeIsLoaded = false
    }

    /**
     * @param {TextDataStructure} fileContent 
     * @param {String} longestLine 
     * @param {Number} id
     */
    loadContentFromFileWithName(fileContent, longestLine, id) {
        this.id = id
        this.linesLoader.loadContentForText(fileContent, id)
        this.loaderElementResizeObserver.notifyListeners(this.linesLoader.getMaxLines())
        const width = calculateWidthForText(this.lineContentElement, longestLine) + this.bufferZoneForLineContent
        this.lineElementResizeObserver.notifyListeners(width)
        this.codeIsLoaded = true
    }

    /**
     * 
     * @param {Number} newHeight 
     */
    updateHeight(newHeight) {
        this.height = newHeight
    }

    /**
 * 
 * @param {Number} newWidth 
 * @param {Number} newHeight 
 */
    updateScreenSizes(newWidth, newHeight) {
        this.maxVisibileLinesOnScreen = Math.round(newHeight / this.minLineHeight)
        if (this.codeIsLoaded)
            this.linesLoader.updateMaxVisibleLinesOnScreen(this.maxVisibileLinesOnScreen)
        else this.linesLoader.setMaxVisibleLinesOnScreen(this.maxVisibileLinesOnScreen)
    }

    /**
     * 
     * @param {Number} offset 
     */
    updateVisibleLinesOnVerticalScrolling(offset) {
        if (this.codeIsLoaded)
            this.linesLoader.reloadLinesForNewTopOffset(offset)
    }

    /**
     * 
     * @param {Number} topOffset 
     */
    reloadLines(topOffset) {
        this.linesLoader.reloadLines(topOffset, this.id)
    }
}