export default class ContentScrollingHandler {
    /**
     * @param {Number} id
     * @param {Number} lineContentWidth
     * @param {Number} lineNumerationWidth
     * @param {Number} codePanelWidth
     * @param {Number} barWidth
     * @param {HTMLElement} lineContentElement 
     */
    constructor(id, lineContentWidth, lineNumerationWidth, codePanelWidth, barWidth, lineContentElement) {
        this.lineNumerationWidth = lineNumerationWidth
        this.bufferZone = 50
        this.lineContentWidth = lineContentWidth + this.bufferZone
        this.codePanelWidth = codePanelWidth
        this.barWidth = barWidth
        this.lineContentElement = lineContentElement
        this.maxLeftOffset = 0
        this.minLeftOffset = this._defineMinLeftOffset()
        this.leftOffset = 0
        console.log(id)
        this.caretPlacer = document.getElementById(`caret-placer-${id}`)
    }

    reload() {
        const percentage = this.getPerentageOfScroll()
        this.scrollWithPercentage(percentage)
    }

    _defineMinLeftOffset() {
        return (this.lineContentWidth - this.codePanelWidth - this.barWidth) * -1
    }

    updateMinLeftOffset(codePanelWidth, lineContentWidth) {
        this.lineContentWidth = lineContentWidth + this.bufferZone
        this.codePanelWidth = codePanelWidth
        this.minLeftOffset = (this.lineContentWidth - this.codePanelWidth - this.barWidth) * -1
    }

    /**
     * 
     * @param {Number} percentage 
     */
    scrollWithPercentage(percentage) {
        const newOffset = (this.minLeftOffset * (percentage / 100)) + this.maxLeftOffset
        this.leftOffset = newOffset > this.maxLeftOffset ? this.maxLeftOffset : newOffset < this.minLeftOffset ? this.minLeftOffset : newOffset
        const leftOffset = this.leftOffset + this.lineNumerationWidth
        this.lineContentElement.style = `left: ${leftOffset}px;`
        this.caretPlacer.style = `left: ${leftOffset}px;`
    }

    scrollWithOffset(offset) {
        this.updateLeftOffsetWithOffset(offset)
        const leftOffset = this.leftOffset + this.lineNumerationWidth
        this.lineContentElement.style = `left: ${leftOffset}px;`
        this.caretPlacer.style = `left: ${leftOffset}px;`
    }

    updateLeftOffsetWithOffset(offset) {
        const newOffset = this.leftOffset - offset
        this.leftOffset = newOffset > this.maxLeftOffset ? this.maxLeftOffset : newOffset < this.minLeftOffset ? this.minLeftOffset : newOffset
    }

    getPerentageOfScroll() {
        const maxOffset = (this.minLeftOffset) * -1
        const leftOffset = (this.leftOffset) * -1
        return (leftOffset / maxOffset) * 100
    }
}