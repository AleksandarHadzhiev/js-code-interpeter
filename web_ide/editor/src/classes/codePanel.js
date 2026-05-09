import CodePanelResizer from "./codePanelResizer.js";
import CodeLoader from "./codeLoader.js";
import Editor from "./editor.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizer from "./screenResizer.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import CodePanelScroller from "./codePanelScroller.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js";
import LoaderElementResizer from "./loaderElementResizer.js";
import LineContentElementResizer from "./lineContentElementResizer.js";
import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import ProjectFile from "./projectFile.js";
import codePanelScrollerLoader from "./codePanelScrollerLoader.js";
import CodePanelObserver from "./codePanelObserver.js";

export default class CodePanel {
    /**
     * @param {Number} menuWidth 
     * @param {ResizeDraggerObserver} resizeDraggerObserver 
     * @param {ScreenResizerObserver} screenResizerObserver
     */
    constructor(menuWidth, resizeDraggerObserver, screenResizerObserver) {
        this.screen = document.getElementById('screen')
        this.contentElement = document.getElementById('content')
        this.screenWidth = this.screen.offsetWidth
        this.loaderElement = document.getElementById('loader')
        this.lineNumerationElement = document.getElementById('line-numeration')
        this.lineContentElement = document.getElementById('line-content')
        // this.lineContentResizer = new LineContentElementResizer(this.lineContentElement)
        this.lineContentResizeObserver = new LineContentElementResizeObseever()
        this.lineContentWidth = this.lineContentElement.offsetWidth
        this.lineNumerationWidth = this.lineNumerationElement.offsetWidth
        this.screenHeight = this.screen.offsetHeight
        this.codePanelObserver = new CodePanelObserver(
            menuWidth, this.screen, this.screenHeight,
            this.lineNumerationElement, this.lineContentElement,
            this.lineContentResizeObserver, resizeDraggerObserver, screenResizerObserver)
        // this.loaderElementResizeObserver = new LoaderElementResizeObserver()
        // this.loaderElementResizer = new LoaderElementResizer(this.loaderElement)
        this.screenResizer = new ScreenResizer(screenResizerObserver, this.screen)
        this.codePanelResizer = new CodePanelResizer(menuWidth, this.screenWidth, this.screen)
        // this.codeLoader = new CodeLoader(this.screen, this.screenHeight,
        //     this.loaderElementResizeObserver, this.lineNumerationElement,
        //     this.lineContentElement, this.lineContentResizeObserver)
        // this.loaderHandler = new LoaderHandler(
        //     this.codeLoader.height, this.screenHeight, this.loaderElement
        // )
        // this.codePanelScrollerLoader = new codePanelScrollerLoader(
        //     menuWidth, this.lineNumerationWidth, this.screenWidth, this.screenHeight,
        //     this.codeLoader, this.loaderHandler, this.lineContentElement, this.loaderElementResizeObserver)
        // this.editor = new Editor(
        //     this.contentElement, menuWidth, this.screenWidth, resizeDraggerObserver,
        //     screen, screenResizerObserver, this.screenHeight,
        //     this.codeLoader.linesLoader, this.lineContentElement, this.lineNumerationWidth)
        // this.loaderElementResizeObserver.addListener(this.loaderElementResizer)
        // this.loaderElementResizeObserver.addListener(this.codeLoader)
        // this.loaderElementResizeObserver.addListener(this.codePanelScrollerLoader)
        // this.loaderElementResizeObserver.addListener(this.loaderHandler)
        // screenResizerObserver.addScreenResizeListener(this.codeLoader)
        // this.lineContentResizeObserver.addListener(this.lineContentResizer)
        // this.lineContentResizeObserver.addListener(this.codePanelScrollerLoader)
        resizeDraggerObserver.addResizeListener(this.codePanelResizer)
        screenResizerObserver.addScreenResizeListener(this.codePanelResizer)
        // resizeDraggerObserver.addResizeListener(this.codePanelScrollerLoader)
        // screenResizerObserver.addScreenResizeListener(this.codePanelScrollerLoader)
    }

    /**
     * 
     * @param {ProjectFile} projectFile 
     */
    updateForFile(projectFile) {
        this.codePanelObserver.openFile(projectFile)
    }
}