import CustomHorizontalScrollbar from "../components/scrollbars/horizontal.js";
import CustomVerticalScrollbar from "../components/scrollbars/vertical.js";
import CodeLoader from "./codeLoader.js";
import CodePanelScroller from "./codePanelScroller.js";
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";

export default class CodePanelScrollerLoader {
    /**
     * @param {Number} id
     * @param {Number} menuWidth
     * @param {Number} lineNumerationtWidth
     * @param {Number} screenWidth 
     * @param {Number} screenHeight 
     * @param {CodeLoader} codeLoader
     * @param {LoaderHandler} loaderHandler
     * @param {HTMLElement} lineContentElement
     * @param {LoaderElementResizeObserver} loaderElementResizeObserver
     */
    constructor(id, menuWidth, lineNumerationtWidth, screenWidth, screenHeight, codeLoader, loaderHandler, lineContentElement, loaderElementResizeObserver) {
        this.id = id
        this.editorView = document.getElementById(`editor-view-${id}`)
        this.barVerticalWidth = 25
        this.offseLeftForScrollbar = menuWidth + this.barVerticalWidth
        this.leftOffset = menuWidth
        this.codePanelWidth = screenWidth
        this.lineNumerationtWidth = lineNumerationtWidth
        this.screenWidth = screenWidth
        this.screenHeight = screenHeight
        this.loaderHeight = 0
        this.lineContentWidth = screenWidth
        this.isInUse = false
        this.horizontalBar = document.getElementById('scrollable-area-horizontal')
        this.verticalBar = document.getElementById(`scrollable-area-vertical-${id}`)
        this.customHorizontalScrollbar = new CustomHorizontalScrollbar(id)
        this.customVerticalScrollbar = new CustomVerticalScrollbar(id)
        this.codePanelScroller = new CodePanelScroller(id,
            codeLoader, loaderHandler, lineNumerationtWidth,
            loaderElementResizeObserver, lineContentElement
        )
    }

    /**
     * 
     * @param {Boolean} isInUse 
     */
    switchIsInUse(isInUse) {
        this.codePanelScroller.setIsInUse(isInUse)
        this.isInUse = isInUse
    }

    reloadPositioning() {
        if (this.horizontalBar) {
            this.codePanelScroller.reloadHorizontalPositioning()
        }
        if (this.verticalBar) {
            this.codePanelScroller.reloadVerticalPositioning()
        }
    }

    updateProportions(newWidth) {
        this.leftOffset = newWidth + this.lineNumerationtWidth
        this.codePanelWidth = this.screenWidth - this.leftOffset
        this._changeVisibilityForHorizontalScrollbar()
    }

    updateScreenSizes(newWidth, newHeight) {
        this.screenWidth = newWidth
        this.screenHeight = newHeight
        this.codePanelWidth = this.screenWidth - this.leftOffset
        this._changeVisibilityForHorizontalScrollbar(this.id)
        this._changeVisibilityForVerticalScrollbar(this.id)
    }

    updateHeight(height) {
        this.loaderHeight = height
        this._changeVisibilityForVerticalScrollbar()
    }

    updateLineContentWidth(newWidth) {
        this.lineContentWidth = newWidth
        this._changeVisibilityForHorizontalScrollbar()
    }

    _changeVisibilityForHorizontalScrollbar() {
        if (this.lineContentWidth > this.codePanelWidth && this.horizontalBar == null) {
            this.horizontalBar = this.customHorizontalScrollbar.buildScrollableAreaHorizontal()
            let width = this.codePanelWidth - this.offseLeftForScrollbar
            // this.horizontalBar.style = `left: ${this.leftOffset}px; width: ${width}px;`
            this.editorView.appendChild(this.horizontalBar)
            this.codePanelScroller.setHorizontalScroller(this.screenHeight, this.screenWidth, this.lineContentWidth, this.leftOffset)
        }
        else if (this.lineContentWidth > this.codePanelWidth && this.horizontalBar) {
            let width = this.codePanelWidth - this.offseLeftForScrollbar
            // this.horizontalBar.style = `left: ${this.leftOffset}px; width: ${width}px;`
            this.codePanelScroller.updateProportions(this.leftOffset, width, this.lineContentWidth, this.screenHeight)
        }
        else if (this.lineContentWidth < this.codePanelWidth) {
            if (this.horizontalBar) {
                this.horizontalBar.remove()
                this.horizontalBar = null
                this.codePanelScroller.setHorizontalToNull()
            }
        }
    }

    _changeVisibilityForVerticalScrollbar() {
        if (this.loaderHeight > this.screenHeight && this.verticalBar == null) {
            this.verticalBar = this.customVerticalScrollbar.buildScrollableAreaVertical()
            this.editorView.appendChild(this.verticalBar)
            this.codePanelScroller.setVerticalScroller(this.screenHeight, this.screenWidth)
        }
        else if (this.loaderHeight > this.screenHeight && this.verticalBar != null) {
            this.codePanelScroller.updateHeightForVerticalScroller(this.screenHeight, this.screenWidth)
        }
        else if (this.loaderHeight < this.screenHeight) {
            if (this.verticalBar) {
                this.verticalBar.remove()
                this.verticalBar = null
                this.codePanelScroller.setVerticalToNull()
            }
        }
    }
}