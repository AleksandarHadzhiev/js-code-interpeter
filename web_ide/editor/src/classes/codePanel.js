import CodePanelResizer from "./codePanelResizer.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import ProjectFile from "./projectFile.js";
import CodePanelObserver from "./codePanelObserver.js";
import TextDataStructure from "../DataStructures/TextDataStructure.js";

export default class CodePanel {
    /**
     * @param {Number} id 
     * @param {Number} menuWidth 
     * @param {ResizeDraggerObserver} resizeDraggerObserver 
     * @param {ScreenResizerObserver} screenResizerObserver
     */
    constructor(id, menuWidth, resizeDraggerObserver, screenResizerObserver) {
        this.screen = document.getElementById('screen')
        this.contentElement = document.getElementById(`content-${id}`)
        this.screenWidth = this.screen.offsetWidth
        this.loaderElement = document.getElementById(`loader-${id}`)
        this.lineNumerationElement = document.getElementById(`line-numeration-${id}`)
        this.lineContentElement = document.getElementById(`line-content-parent-${id}`)
        this.lineContentResizeObserver = new LineContentElementResizeObseever()
        this.lineContentWidth = this.lineContentElement.offsetWidth
        this.lineNumerationWidth = this.lineNumerationElement.offsetWidth
        this.screenHeight = this.screen.offsetHeight
        this.codePanelObserver = new CodePanelObserver(
            menuWidth, this.screen, this.screenHeight,
            this.lineNumerationElement, this.lineContentElement,
            this.lineContentResizeObserver, resizeDraggerObserver, screenResizerObserver)
        this.codePanelResizer = new CodePanelResizer(menuWidth, this.screenWidth, this.screen, this.contentElement)
        resizeDraggerObserver.addResizeListener(this.codePanelResizer)
        screenResizerObserver.addScreenResizeListener(this.codePanelResizer)
        this.id = id
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     * @param {TextDataStructure} projectFile 
     */
    updateForFile(projectFile, structure) {
        this.codePanelObserver.openFile(projectFile, this.contentElement, this.id, structure)
    }
}