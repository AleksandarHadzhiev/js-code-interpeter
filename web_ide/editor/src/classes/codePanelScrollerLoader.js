import CustomHorizontalScrollbar from "../components/scrollbars/horizontal.js";
import CustomVerticalScrollbar from "../components/scrollbars/vertical.js";
import CodePanelScroller from "./codePanelScroller.js";

export default class codePanelScrollerLoader {
    /**
     * @param {Number} menuWidth
     * @param {Number} lineNumerationtWidth
     * @param {Number} screenWidth 
     * @param {Number} screenHeight 
     */
    constructor(menuWidth, lineNumerationtWidth, screenWidth, screenHeight) {
        this.editorView = document.getElementById('editor-view')
        this.barVerticalWidth = 25
        this.offseLeftForScrollbar = menuWidth + this.barVerticalWidth
        this.leftOffset = menuWidth
        this.codePanelWidth = screenWidth
        this.lineNumerationtWidth = lineNumerationtWidth
        this.screenWidth = screenWidth
        this.screenHeight = screenHeight
        this.loaderHeight = 0
        this.lineContentWidth = 0
        this.horizontalBar = null
        this.verticalBar = null
        this.customHorizontalScrollbar = new CustomHorizontalScrollbar()
        this.customVerticalScrollbar = new CustomVerticalScrollbar()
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
        this._changeVisibilityForHorizontalScrollbar()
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
            this.horizontalBar.style = `left: ${this.leftOffset}px; width: ${width}px;`
            this.editorView.appendChild(this.horizontalBar)
        }
        else if (this.lineContentWidth > this.codePanelWidth && this.horizontalBar) {
            let width = this.codePanelWidth - this.offseLeftForScrollbar
            this.horizontalBar.style = `left: ${this.leftOffset}px; width: ${width}px;`
        }
        else if (this.lineNumerationtWidth < this.codePanelWidth) {
            if (this.horizontalBar) {
                this.horizontalBar.remove()
                this.horizontalBar = null
            }
        }
    }

    _changeVisibilityForVerticalScrollbar() {
        if (this.loaderHeight > this.screenHeight && this.verticalBar == null) {
            this.verticalBar = this.customVerticalScrollbar.buildScrollableAreaVertical()
            this.editorView.appendChild(this.verticalBar)
        }
        else if (this.loaderHeight < this.screenHeight) {
            if (this.verticalBar) {
                this.verticalBar.remove()
                this.verticalBar = null
            }
        }
    }
}