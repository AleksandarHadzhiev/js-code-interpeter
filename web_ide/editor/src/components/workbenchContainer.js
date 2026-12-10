import { SplitView } from "../classes/SplitView.js"
import { CustomEditorContainer } from "./editorContainer.js"
/**
 * 
 * @param {HTMLElement} workbench 
 */
export function openEditor(workbench) {
    const customEditor = new CustomEditorContainer()
    workbench.appendChild(customEditor)
}

/**
 * 
 * @param {HTMLElement} workbench 
 * @param {SplitView} splitView
 */
export function openNewSplit(workbench, splitView) {
    const split = document.createElement('div')
    splitView.element = split
    console.log(splitView)
    workbench.appendChild(split)
}