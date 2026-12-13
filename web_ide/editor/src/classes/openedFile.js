import ContentPicker from "./contentPicker.js"
import ProjectFile from "./projectFile.js"
import CodeLoader from "./codeLoader.js";
import LoaderElementResizeObserver from "./loaderElementResizeObserver.js";
import LineContentElementResizeObseever from "./lineContentElementResizeObserver.js";
import calculateWidthForText from "./calculators/widthOfTextCalculator.js";
import LoaderHandler from "./scrollingMechanisms/LoaderHandler.js";
import LoaderElementResizer from "./loaderElementResizer.js";
import CodePanelScrollerLoader from "./codePanelScrollerLoader.js";
import LineContentElementResizer from "./lineContentElementResizer.js";
import ResizeDraggerObserver from "./resizeObserver.js";
import ScreenResizerObserver from "./screenResizerObserver.js";
import Editor from "./editor.js"
import TextDataStructure from "../DataStructures/TextDataStructure.js";
import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js";
import ScrollOnCaretMovement from "./scrollingMechanisms/scrollOnCaretMovement.js";
import CaretMover from "./caretMover.js"

export default class OepenedFile {

    /**
     * @param {TextDataStructure} structure
     * @param {Number} id
     * @param {Number} menuWidth
     * @param {ProjectFile} projectFile 
     * @param {HTMLElement} screen 
     * @param {Number} screenHeight 
     * @param {HTMLElement} lineNumerationElement 
     * @param {HTMLElement} lineContentElement 
     * @param {LineContentElementResizeObseever} lineContentResizeObserver 
     * @param {ResizeDraggerObserver} resizeDraggerObserver
     * @param {ScreenResizerObserver} screenResizerObserver
     * @param {HTMLElement} contentElement
    */
    constructor(
        structure,
        id, menuWidth, projectFile, screen, screenHeight,
        lineNumerationElement, lineContentElement,
        lineContentResizeObserver,
        resizeDraggerObserver, screenResizerObserver,
        contentElement
    ) {
        this.isInUse = false
        this.menuWidth = menuWidth
        this.loaderElement = document.getElementById(`loader-${id}`)
        this.contentElement = contentElement
        this.loaderElementResizeObserver = new LoaderElementResizeObserver()
        this.lineElementResizeObserver = lineContentResizeObserver
        this.screen = screen
        this.screenHeight = screenHeight
        this.fileName = projectFile.name
        this.lineNumerationElement = lineNumerationElement
        this.lineContentElement = lineContentElement
        this.lineContentResizeObserver = lineContentResizeObserver
        this.projectFile = projectFile
        this.lineContentResizer = new LineContentElementResizer(this.lineContentElement)
        this.id = id
        if (this.fileName != "") {
            console.log(this.fileName)
            this._loadOpenedFile(structure, resizeDraggerObserver, screenResizerObserver, id)
            this.tunrOn()
        }
    }

    tunrOn() {
        // this.isInUse = true
        // this.codePanelScrollerLoader.switchIsInUse(this.isInUse)
        // this.editor.setIsInUse(this.isInUse)
    }

    turnOff() {
        // this.isInUse = false
        // if (this.codePanelScrollerLoader) {
        //     this.codePanelScrollerLoader.switchIsInUse(this.isInUse)
        //     this.editor.setIsInUse(this.isInUse)
        // }
    }

    _loadOpenedFile(structure, resizeDraggerObserver, screenResizerObserver, id) {
        console.log(id)
        this.resizeDraggerObserver = resizeDraggerObserver
        this.screenResizerObserver = screenResizerObserver
        this.screenWidth = this.screen.offsetWidth
        this.lineNumerationWidth = this.lineNumerationElement.offsetWidth
        this.loaderElementResizer = new LoaderElementResizer(this.loaderElement)
        this.codeLoader = new CodeLoader(
            this.screen, this.screenHeight, this.loaderElementResizeObserver, this.lineNumerationElement, this.lineContentElement, this.lineContentResizeObserver
        )
        this.loaderHandler = new LoaderHandler(
            this.codeLoader.height, this.screenHeight, this.loaderElement
        )
        this.codePanelScrollerLoader = new CodePanelScrollerLoader(id,
            this.menuWidth, this.lineNumerationWidth, this.screenWidth, this.screenHeight,
            this.codeLoader, this.loaderHandler, this.lineContentElement, this.loaderElementResizeObserver
        )
        this.editor = new Editor(id,
            this.loaderHandler, this.codePanelScrollerLoader, this.contentElement, this.menuWidth, this.screenWidth,
            resizeDraggerObserver, this.screen, screenResizerObserver, this.screenHeight,
            this.codeLoader.linesLoader, this.lineContentElement, this.lineNumerationWidth
        )
        this._setUpListeners()
        this.load(structure)
        const hScroller = this.codePanelScrollerLoader.codePanelScroller.horizontalScroller
        const vScroller = this.codePanelScrollerLoader.codePanelScroller.verticalScroller
        this.caretScroller = new ScrollOnCaretMovement(
            this.loaderHandler,
            vScroller.barVerticalHandler,
            this.codeLoader.linesLoader,
            hScroller.contentScrollingHandler,
            hScroller.barHorizontalHandler
        )
        this.caretMover = new CaretMover(
            this.caretScroller,
            this.codeLoader.lineContentElement,
            id)
    }

    _setUpListeners() {
        this.loaderElementResizeObserver.addListener(this.loaderElementResizer)
        this.loaderElementResizeObserver.addListener(this.codeLoader)
        this.loaderElementResizeObserver.addListener(this.loaderHandler)
        this.loaderElementResizeObserver.addListener(this.codePanelScrollerLoader)
        this.lineContentResizeObserver.addListener(this.codePanelScrollerLoader)
        this.lineContentResizeObserver.addListener(this.lineContentResizer)
        this.resizeDraggerObserver.addResizeListener(this.codePanelScrollerLoader)
        this.screenResizerObserver.addScreenResizeListener(this.codePanelScrollerLoader)
    }


    /**
     * 
     * @param {{line: Number; text: String;}} edit 
     * @param {Number} leftOffset 
     */
    _repositionCarot(edit, leftOffset) {
        const caret = document.getElementById(`caret-${this.id}`)
        const topOffset = calculateTopOffset(edit.line)
        caret.style = `top: ${topOffset}px; left: ${leftOffset}px;`
    }

    reload(edit, textStructure, caretPositionAfterInsert) {
        console.log("HERE")
        let leftOffset = calculateWidthForText(this.contentElement, edit.text)
        if (caretPositionAfterInsert)
            leftOffset = calculateWidthForText(this.contentElement, caretPositionAfterInsert)
        this._repositionCarot(edit, leftOffset)
        this.load(textStructure)
    }

    _temp(triggeredId) {
        if (triggeredId == this.id)
            this.isInUse = true
        else this.isInUse = false
        this.codePanelScrollerLoader.switchIsInUse(this.isInUse)
        this.editor.setIsInUse(this.isInUse)
    }

    load(content) {
        console.log("HMM")
        console.log(this.id)
        this.codeLoader.loadContentFromFileWithName(content, this.projectFile.longestLine, this.id)
        this.codePanelScrollerLoader.reloadPositioning()
    }
}