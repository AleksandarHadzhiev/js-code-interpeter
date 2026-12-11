export default class CustomVerticalScrollbar {
    constructor(id) {
        this.id = id
    }
    buildScrollableAreaVertical() {
        const scrollablearea = document.createElement('div')
        scrollablearea.classList.add('scrollable-area-vertical')
        console.log(this.id)
        scrollablearea.setAttribute('id', `scrollable-area-vertical-${this.id}`)
        const scrollbar = this._buildScrollbarVertical()
        scrollablearea.appendChild(scrollbar)
        return scrollablearea
    }

    _buildScrollbarVertical() {
        const scrollbar = document.createElement('div')
        scrollbar.setAttribute('id', `scrollbar-vertical-${this.id}`)
        scrollbar.classList.add(`scrollbar-vertical`)
        const bar = this._buildBarVertical()
        scrollbar.appendChild(bar)
        return scrollbar
    }

    _buildBarVertical() {
        const bar = document.createElement('div')
        bar.setAttribute('id', `bar-vertical-${this.id}`)
        bar.classList.add(`bar-vertical`)
        return bar
    }
}
