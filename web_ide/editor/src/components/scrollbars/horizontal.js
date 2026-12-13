export default class CustomHorizontalScrollbar {

    constructor(id) {
        this.id = id
    }

    buildScrollableAreaHorizontal() {
        const scrollablearea = document.createElement('div')
        scrollablearea.classList.add('scrollable-area-horizontal')
        scrollablearea.setAttribute('id', `scrollable-area-horizontal-${this.id}`)
        const scrollbar = this._buildScrollbarHorizontal()
        scrollablearea.appendChild(scrollbar)
        return scrollablearea
    }

    _buildScrollbarHorizontal() {
        const scrollbar = document.createElement('div')
        scrollbar.setAttribute('id', `scrollbar-horizontal-${this.id}`)
        scrollbar.classList.add('scrollbar-horizontal')
        const bar = this._buildBarHorizontal()
        scrollbar.appendChild(bar)
        return scrollbar
    }

    _buildBarHorizontal() {
        const bar = document.createElement('div')
        bar.setAttribute('id', `bar-horizontal-${this.id}`)
        bar.classList.add('bar-horizontal')
        return bar
    }
}

