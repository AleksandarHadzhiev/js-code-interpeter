export default class ResizeDraggerObserver {
    constructor() {
        this.resizeListeners = []
    }

    addResizeListener(resizeListener) {
        this.resizeListeners.push(resizeListener)
    }

    /**
     * 
     * @param {Number} newWidth 
     */
    notifyResizeListeners(newWidth) {
        this.resizeListeners.forEach(resizeListener => {
            if (resizeListener)
                resizeListener.updateProportions(newWidth)
        });
    }
    /**
     * 
     * @param {String} id 
     */
    clear(id) {
        for (let index = 0; index < this.resizeListeners.length; index++) {
            const element = this.resizeListeners[index];
            if (element !== null && element !== undefined) {
                if (id === element.id)
                    this.resizeListeners[index] = null
            }
        }
    }
}