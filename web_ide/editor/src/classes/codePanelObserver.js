import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import OepenedFile from "./openedFile.js";
import ProjectFile from "./projectFile.js";
import CodeLoader from "./codeLoader.js";
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js";

export default class CodePanelObserver {
    /**
     * @param {Number} menuWidth
     * @param {HTMLElement} screen 
     * @param {Number} screenHeight 
     * @param {HTMLElement} lineNumerationElement 
     * @param {HTMLElement} lineContentElement 
     * @param {LineContentElementResizeObseever} lineContentResizeObserver 
     * @param {ResizeDraggerObserver} resizeDraggerObserver
     * @param {ScreenResizerObserver} screenResizerObserver 
    */
    constructor(menuWidth, screen, screenHeight, lineNumerationElement,
        lineContentElement, lineContentResizeObserver,
        resizeDraggerObserver, screenResizerObserver) {
        this.openedFiles = new Map()
        this.menuWidth = menuWidth
        this.currentFile = new OepenedFile(0, menuWidth, new ProjectFile("", "", ""))
        this.screen = screen
        this.screenHeight = screenHeight
        this.lineNumerationElement = lineNumerationElement
        this.lineContentElement = lineContentElement
        this.lineContentResizeObserver = lineContentResizeObserver
        this.resizeDraggerObserver = resizeDraggerObserver
        this.screenResizerObserver = screenResizerObserver
    }

    /**
     * @param {ProjectFile} projectFile
     * @param {HTMLElement} contentElement 
     * @param {number} id
     */
    openFile(projectFile, contentElement, id) {
        let openedFile = this.openedFiles.get(projectFile.name)
        if (openedFile && this.currentFile.fileName != openedFile.fileName) {
            this.currentFile.turnOff()
            openedFile.reload()
            this.currentFile = openedFile
            openedFile.tunrOn()
        }
        else if (openedFile == null) {
            this.currentFile.turnOff()
            this.currentFile = new OepenedFile(id, this.menuWidth, projectFile,
                this.screen, this.screenHeight, this.lineNumerationElement,
                this.lineContentElement, this.lineContentResizeObserver,
                this.resizeDraggerObserver, this.screenResizerObserver, contentElement)
            this.openedFiles.set(projectFile.name, this.currentFile)
        }
        this.currentFile.reload()
    }
}