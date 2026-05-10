import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import LinesLoader from "./scrollingMechanisms/LinesLoader.js";
import TextHighlighter from "./textHighlighter.js";
import LineContentElementResizer from "./lineContentElementResizer.js";
import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import CodePanelScrollerLoader from "./codePanelScrollerLoader.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";

export default class Editor {
    /**
     * @param {LoaderHandler} loaderHandler 
     * @param {CodePanelScrollerLoader} codePanelScrollerLoader
     * @param {HTMLElement} contentElement
     * @param {Number} defaultMenuWidth 
     * @param {Number} widthOfScreen 
     * @param {ResizeDraggerObserver} resizeDraggerObserver 
     * @param {HTMLElement} screen 
     * @param {ScreenResizerObserver} screenResizerObserver
     * @param {Number} screenHeight 
     * @param {LinesLoader} linesLoader 
     * @param {HTMLElement} lineContentElement
     * @param {Number} lineNumerationWidth 
     */
    constructor(loaderHandler, codePanelScrollerLoader, contentElement, defaultMenuWidth, widthOfScreen, resizeDraggerObserver, screen, screenResizerObserver, screenHeight, linesLoader, lineContentElement, lineNumerationWidth) {
        this.offsetTop = document.getElementById('navigation').offsetHeight
        this.isInUse = false
        this.textHighlighter = new TextHighlighter(
            loaderHandler,
            codePanelScrollerLoader,
            linesLoader,
            this.offsetTop,
            contentElement,
            lineNumerationWidth,
            defaultMenuWidth,
            screen,
            screenHeight,
            resizeDraggerObserver,
            screenResizerObserver)
        this.isSelectingText = false
        lineContentElement.addEventListener('mousedown', (event) => {
            if (this.isInUse) {
                this.isSelectingText = true
            }
        })

        window.addEventListener('mousemove', (event) => {
            if (this.isSelectingText) {
                this.textHighlighter.highlightText(event)
            }
            else if (this.isInUse && this.isSelectingText == false) {
                this.textHighlighter.displaySelectedText()
            }
        })

        window.addEventListener('wheel', (event) => {
            if (this.isInUse && this.isSelectingText == false) {
                this.textHighlighter.displaySelectedText()
            }
        })

        window.addEventListener('mouseup', (event) => {
            this.isSelectingText = false
            this.textHighlighter.cleanUpAfterMouseRelease()
        })
    }

    /**
     * 
     * @param {Boolean} isInUse 
     */
    setIsInUse(isInUse) {
        this.isInUse = isInUse
        this.textHighlighter.displaySelectedText()

    }
}