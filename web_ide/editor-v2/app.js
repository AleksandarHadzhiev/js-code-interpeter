// import { IDE } from "./src/ide.js";

// const ide = new IDE()
// console.log(ide.text)

import { editText, openFile, getMutator, mutate } from "./src/functions/index.js";
import { setFile, getFile, updateContent } from "./src/storage/file.js";
import { Editor } from "./src/UI/editor.js";

const openFileButton = document.getElementById('openFileJs')
const openFileButtonnCSS = document.getElementById('openFileCSS')
const getFileButton = document.getElementById('getFile')
const insertTextButton = document.getElementById('insertText')

const editor = new Editor()

openFileButton.addEventListener('click', (e) => {
    clickButton(openFileButton)
});

/**
 * 
 * @param {HTMLElement} button 
 */
function clickButton(button) {
    const fileName = button.textContent
    const file = openFile(fileName)
    setFile(file)
}

openFileButtonnCSS.addEventListener('click', (e) => {
    clickButton(openFileButtonnCSS)
})

getFileButton.addEventListener('click', (e) => {
    // how should this even be executed??
    const file = getFile()
    const mutator = getMutator(file)
    console.log(file)
    console.log(mutator)
})

insertTextButton.addEventListener("click", () => {
    editor.edit(updateContent(mutate(getMutator(getFile()), "s")))
})