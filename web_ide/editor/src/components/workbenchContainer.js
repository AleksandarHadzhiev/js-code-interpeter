import { SplitView } from "../classes/SplitView.js"
import { CustomEditorContainer } from "./editorContainer.js"
/**
 * 
 * @param {HTMLElement} splitView 
 */
export function openEditor(splitView) {
    const customEditor = new CustomEditorContainer()
    splitView.appendChild(customEditor)
}

/**
 * 
 * @param {HTMLElement} workbench 
 * @param {SplitView} splitView
 */
export function openNewSplit(workbench, splitView) {
    const split = document.createElement('div')
    openEditor(split)
    splitView.element = split
    workbench.appendChild(split)
}