import { SplitView } from "../classes/SplitView.js"
import { CustomEditorContainer } from "./editorContainer.js"
import { buildHeader, buildHeadersMenu } from "./fileHeader.js"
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
    split.setAttribute('id', `split-${splitView.splitViewID}`)
    const headerMenu = buildHeadersMenu(splitView.editorID)
    split.appendChild(headerMenu)
    openEditor(split, splitView.editorID)
    workbench.appendChild(split)
    splitView.element = split

}