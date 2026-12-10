export default class WorkbenchResizer {
    /**
     * 
     * @param {Number} defaultMenuWidth 
     * @param {Number} screenWidth 
     */
    constructor(defaultMenuWidth, screenWidth) {
        this.content = document.getElementById('workbench')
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
        this.width = this.screenWidth - this.leftOffset - this.defaultMenuWidth
        this.content.style = `
                left: ${this.leftOffset + this.defaultMenuWidth}px;
                width: ${this.width}px;
            `
    }

    updateScreenSizes(newWidth) {
        this.width = newWidth - this.leftOffset - this.defaultMenuWidth
        this.screenWidth = newWidth
        this.content.style = `
                left: ${this.leftOffset + this.defaultMenuWidth}px;
                width: ${this.width}px;
        `
    }
}