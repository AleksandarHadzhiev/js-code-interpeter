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
        this.isScrolling = false
        this.isInUse = false

        lineContentElement.addEventListener('mousedown', (event) => {
            if (this.isInUse) {
                this.isSelectingText = true
            }
        })

        window.addEventListener('mousedown', (event) => {
            if (this.isInUse && this.isSelectingText == false) {
                const target = event.target
                if (target.id == "bar-vertical" || target.id == "bar-horizontal")
                    this.isScrolling = true
            }
        })

        window.addEventListener('mousemove', (event) => {
            if (this.isSelectingText) {
                this.textHighlighter.highlightText(event)
            }
            else if (this.isInUse && this.isScrolling == true) {
                this.textHighlighter.displaySelectedText()
            }
        })

        window.addEventListener('wheel', (event) => {
            if (this.isInUse && this.isSelectingText == false) {
                this.textHighlighter.displaySelectedText()
            }
        })

        window.addEventListener('mouseup', (event) => {
            if (this.isSelectingText == true && this.isInUse == true) {
                this.isSelectingText = false
                this.textHighlighter.cleanUpAfterMouseRelease()
            }
            else if (this.isInUse && this.isScrolling == true) {
                this.isScrolling = false
            }
        })

        window.addEventListener('keydown', (e) => {
            if (this.isInUse) {
                const isForWholeTextSelection = e.ctrlKey && e.key.toLowerCase() == "a"
                if (isForWholeTextSelection) {
                    this.textHighlighter.highlightFullText(
                        linesLoader.firstVisibleLine,
                        linesLoader.lastVisibleLine,
                        linesLoader.textToWorkWith
                    )
                }
            }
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