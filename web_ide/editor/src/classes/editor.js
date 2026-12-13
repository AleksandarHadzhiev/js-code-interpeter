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
     * @param {Number} id 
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
    constructor(id, loaderHandler, codePanelScrollerLoader, contentElement, defaultMenuWidth, widthOfScreen, resizeDraggerObserver, screen, screenResizerObserver, screenHeight, linesLoader, lineContentElement, lineNumerationWidth) {
        this.offsetTop = document.getElementById('navigation').offsetHeight

        this.textHighlighter = new TextHighlighter(
            id,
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
        this.isAllowedClick = false
        this.clickedSomewhere = false
        this.isStartingTextSelection = false
        lineContentElement.addEventListener('mousedown', (event) => {
            if (this.isInUse) {
                this.isStartingTextSelection = true
            }
        })

        window.addEventListener('mousedown', (event) => {
            if (this.isInUse && this.isStartingTextSelection == false) {
                const target = event.target
                if (target.id == "bar-vertical" || target.id == "bar-horizontal") {
                    this.isScrolling = true
                    this.isAllowedClick = true
                }
                else if (target.className == 'icon' || target.className == 'file-name' || target.id == 'resize-dragger') {
                    this.isAllowedClick = true
                }
                else {
                    this.isAllowedClick = false
                }
            }
            else if (this.isInUse) {
                this.clickedSomewhere = true
            }
        })

        window.addEventListener('mousemove', (event) => {
            if (this.isStartingTextSelection) {
                this.isSelectingText = true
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
            if (this.isInUse && (this.isSelectingText == true || this.clickedSomewhere == true)) {
                if (this.isSelectingText)
                    this.textHighlighter.cleanUpAfterMouseRelease()
                else if (this.isAllowedClick == false) {
                    this.textHighlighter.cleanSelectedText()
                }
            }
            this.isAllowedClick = false
            this.isSelectingText = false
            this.isScrolling = false
            this.clickedSomewhere = false
            this.isStartingTextSelection = false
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

    cleanSelectedText() {
        this.textHighlighter.cleanSelectedText()
    }
}