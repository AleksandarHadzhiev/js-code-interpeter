import { SplitView } from "../classes/SplitView.js"
import { CustomEditorContainer } from "./editorContainer.js"
import { buildHeadersMenu } from "./fileHeader.js"
/**
 * 
 * @param {HTMLElement} splitView 
 * @param {String} id
 */
export function openEditor(splitView, id) {
    const customEditor = new CustomEditorContainer(id)
    splitView.appendChild(customEditor)
}

/**
 * 
 * @param {HTMLElement} workbench 
 * @param {String} id
 */
export function openNewSplit(workbench, id) {
    const split = document.createElement('div')
    split.setAttribute('id', `split-${id}`)
    const headerMenu = openNewHeader(id, split)
    openEditor(split, id)
    workbench.appendChild(split)
    return headerMenu
}

/**
 * 
 * @param {String} id 
 * @param {HTMLElement} splitElement 
 */
function openNewHeader(id, splitElement) {
    const headerMenu = buildHeadersMenu(id)
    splitElement.appendChild(headerMenu)
    return headerMenu
}