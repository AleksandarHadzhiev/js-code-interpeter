import { CustomEditorContainer } from "./editorContainer.js"
/**
 * 
 * @param {HTMLElement} workbench 
 */
export function openEditor(workbench) {
    const customEditor = new CustomEditorContainer()
    workbench.appendChild(customEditor)
}