export default class CodePanelResizer {
    /**
     * 
     * @param {Number} defaultMenuWidth 
     * @param {Number} screenWidth 
     * @param {HTMLElement} screen 
     * @param {HTMLElement} contentElement
     */
    constructor(defaultMenuWidth, screenWidth, screen, contentElement) {
        this.content = contentElement
        this.screenWidth = screenWidth
        this.defaultMenuWidth = defaultMenuWidth
        this.defaultWidth = this.screenWidth - defaultMenuWidth
        this.width = this.defaultWidth
        this.leftOffset = 0
    }

    /**
 * 
 * @param {Number} width 
 */
    updateProportions(width) {
        this.leftOffset = width
        this.width = this.screenWidth - this.leftOffset
        this.content.style = `
                left: ${this.leftOffset}px;
                width: ${this.width}px;
            `
    }

    updateScreenSizes(newWidth, newHeight) {
        this.width = newWidth - this.leftOffset
        this.screenWidth = newWidth
        this.content.style = `
                left: ${this.leftOffset}px;
                width: ${this.width}px;
        `
    }
}