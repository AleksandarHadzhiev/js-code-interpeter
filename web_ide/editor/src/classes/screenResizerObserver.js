import { Workbench } from "./Workbench.js";
export default class ScreenResizerObserver {
    constructor() {
        this.screenResizeListeners = []
        this._workebench = null
    }

    addScreenResizeListener(screenResizeListener) {
        this.screenResizeListeners.push(screenResizeListener)
    }

    /**
     * @param {Workbench} workbenchItem 
     */
    set workebench(workbenchItem) {
        this._workebench = workbenchItem
    }

    /**
     * 
     * @param {Number} newWidth 
     * @param {Number} newHeight
     */
    notifyResizeListeners(newWidth, newHeight) {
        this.screenResizeListeners.forEach(screenResizeListener => {
            screenResizeListener.updateScreenSizes(newWidth, newHeight)
        });
        this._workebench.updateProportions()
    }
}