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
import { TextEditsObserver } from "./TextEditsObserver.js";
import { checkIfThereIsMarker, getPosition } from "../functions/textOperations.js";
import { calculateTopOffset } from "./calculators/calculateTopOffsetForLine.js";
import { TextSelectionRnage } from "../DataStructures/TextSelection.js";
import ScrollOnCaretMovement from "./scrollingMechanisms/scrollOnCaretMovement.js";
import CaretMover from "./caretMover.js"

export default class OepenedFile {

    /**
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
        if (this.fileName != "") {
            this._loadOpenedFile(resizeDraggerObserver, screenResizerObserver, id)
            this.tunrOn()
        }
        this.id = id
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

    _loadOpenedFile(resizeDraggerObserver, screenResizerObserver, id) {
        this.resizeDraggerObserver = resizeDraggerObserver
        this.screenResizerObserver = screenResizerObserver
        this.screenWidth = this.screen.offsetWidth
        this.lineNumerationWidth = this.lineNumerationElement.offsetWidth
        this.loaderElementResizer = new LoaderElementResizer(this.loaderElement)
        this.fileContent = new TextDataStructure(new ContentPicker().pickTextFromFileWithName(this.fileName))
        this.editsObserver = new TextEditsObserver()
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
        this.editsObserver.setTrigger(this.fileContent)
        document.getElementById('writer').addEventListener('input', (e) => {
            if (this.triggeredId !== this.id) return

            this.contentElement = document.getElementById(`content-${this.id}`)
            const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
            const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
            if (e.data !== null) {
                let positionRange = null
                if (start && end && checkIfThereIsMarker(this.id)) {
                    const selectionRange = new TextSelectionRnage(start, end)
                    positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
                }
                else {
                    const position = getPosition(this.fileContent.lines(), this.contentElement, id)
                    positionRange = { start: position, end: null }
                }
                const edit = this.editsObserver.notify(e.data, positionRange)
                const leftOffset = calculateWidthForText(this.contentElement, edit.text)
                this._repositionCarot(edit, leftOffset)
                this.reload()
            }
            if (start) {
                this.editor.cleanSelectedText()
            }
        })

        document.getElementById('writer').addEventListener('keydown', (e) => {
            if (this.triggeredId !== this.id) return

            this.contentElement = document.getElementById(`content-${this.id}`)
            const start = this.editor.textHighlighter.textSelector.highlighter.startingPoint
            const end = this.editor.textHighlighter.textSelector.highlighter.endingPoint
            let positionRange = null
            if (start && end && checkIfThereIsMarker(this.id)) {
                const selectionRange = new TextSelectionRnage(start, end)
                positionRange = selectionRange.translateSelectionRangeIntoTextPositionRange(this.contentElement)
            }
            else {
                const position = getPosition(this.fileContent.lines(), this.contentElement, id)
                positionRange = { start: position, end: null }
            }
            if (e.key.toLowerCase() === "enter") {
                const edit = this.editsObserver.notify('\n', positionRange)
                // const caretPositionAfterInsert = this.editsObserver.notify('\n', position)
                // const leftOffset = calculateWidthForText(this.contentElement, caretPositionAfterInsert)
                this._repositionCarot(edit, 0)
                this.reload()
            }
            else if (e.key.toLowerCase() === "backspace") {
                const edit = this.editsObserver.notify('backspace', positionRange)
                const leftOffset = calculateWidthForText(this.contentElement, edit.text)
                this._repositionCarot(edit, leftOffset)
                this.reload()
                this.editor.cleanSelectedText()
            }
            else {
                const caret = document.getElementById(`caret-${this.id}`)
                console.log(caret)
                if (caret) {
                    this.caretMover.moveCaretBasedOnKeybordKey(e, caret)
                }
            }
        })

        window.addEventListener('mouseup', (e) => {
            if (checkIfThereIsMarker(this.id)) {
                document.getElementById('writer').focus()
            }
        })

        this._setUpListeners()
        this.codeLoader.loadContentFromFileWithName(this.fileContent, this.projectFile.longestLine, id)

        writer.addEventListener('app:focus', (event) => {
            this.triggeredId = event.detail.id
            if (this.triggeredId == this.id)
                this.isInUse = true
            else this.isInUse = false
            this.codePanelScrollerLoader.switchIsInUse(this.isInUse)
            this.editor.setIsInUse(this.isInUse)
        })
        const hScroller = this.codePanelScrollerLoader.codePanelScroller.horizontalScroller
        const vScroller = this.codePanelScrollerLoader.codePanelScroller.verticalScroller
        this.caretScroller = new ScrollOnCaretMovement(
            this.loaderHandler,
            vScroller.barVerticalHandler,
            this.codeLoader.linesLoader,
            hScroller.contentScrollingHandler,
            hScroller.barHorizontalHandler
        )
        console.log(this.codeLoader.lineContentElement)
        this.caretMover = new CaretMover(
            this.caretScroller,
            this.codeLoader.lineContentElement,
            id)
        console.log(this.caretMover)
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

    reload() {
        this.codeLoader.loadContentFromFileWithName(this.fileContent, this.projectFile.longestLine, this.id)
        this.codePanelScrollerLoader.reloadPositioning()
    }
}