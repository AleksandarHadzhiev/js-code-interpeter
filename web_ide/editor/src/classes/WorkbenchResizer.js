export default class WorkbenchResizer {
    /**
     * 
     * @param {Number} defaultMenuWidth 
     * @param {Number} screenWidth 
     * @param {Function} updateInsideWorkbench
     */
    constructor(defaultMenuWidth, screenWidth, updateInsideWorkbench) {
        this.content = document.getElementById('workbench')
        this.screenWidth = screenWidth
        this.defaultMenuWidth = defaultMenuWidth
        this.defaultWidth = this.screenWidth - defaultMenuWidth
        this.width = this.defaultWidth
        this.leftOffset = 0
        this.updateInsideWorkbench = () => updateInsideWorkbench()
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
        this.updateInsideWorkbench()
    }

    updateScreenSizes(newWidth) {
        this.width = newWidth - this.leftOffset - this.defaultMenuWidth
        this.screenWidth = newWidth
        this.content.style = `
                left: ${this.leftOffset + this.defaultMenuWidth}px;
                width: ${this.width}px;
        `
        this.updateInsideWorkbench()
    }
}