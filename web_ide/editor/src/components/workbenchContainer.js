

class CustomWorkbenchContainer extends HTMLElement {
    constructor() {
        super()
        const testObject = this._buildObjectToTestResizingMechanicsWithSIdebar()
        this.appendChild(testObject)
    }

    _buildObjectToTestResizingMechanicsWithSIdebar() {
        const container = document.createElement('div')
        container.style = `width: 80%; height: 80%; background-color: blue;`
        return container
    }
}

customElements.define('custom-workbench-container', CustomWorkbenchContainer)