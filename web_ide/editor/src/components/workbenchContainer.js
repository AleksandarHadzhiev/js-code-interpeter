import { SplitView } from "../classes/SplitView.js"
import { CustomEditorContainer } from "./editorContainer.js"
import { buildHeadersMenu } from "./fileHeader.js"
/**
 * 
 * @param {HTMLElement} splitView 
 * @param {Number} id
 */
export function openEditor(splitView, id) {
    const customEditor = new CustomEditorContainer(id)
    splitView.appendChild(customEditor)
}

/**
 * 
 * @param {HTMLElement} workbench 
 * @param {SplitView} splitView
 */
export function openNewSplit(workbench, splitView) {
    const split = document.createElement('div')
    split.setAttribute('id', `split-${splitView.id}`)
    openNewHeader(splitView, split)
    openEditor(split, splitView.id)
    workbench.appendChild(split)
    splitView.element = split
}

/**
 * 
 * @param {SplitView} splitView 
 * @param {HTMLElement} splitElement 
 */
export function openNewHeader(splitView, splitElement) {
    const headerMenu = buildHeadersMenu(splitView.id)
    splitElement.appendChild(headerMenu)
}