import { CustomEditorContainer } from "./editorContainer.js"
/**
 * 
 * @param {HTMLElement} workbench 
 */
export function openEditor(workbench) {
    // const customEditor = new CustomEditorContainer()
    const div = document.createElement('div')
    div.style = `width: 100%; height: 100%; background-color:100%; border: white solid 1px;`
    workbench.appendChild(div)
}