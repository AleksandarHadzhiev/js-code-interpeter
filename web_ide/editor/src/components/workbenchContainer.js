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
 */
export function openNewSplit(workbench) {
    const split = document.createElement('div')
    workbench.appendChild(split)
}