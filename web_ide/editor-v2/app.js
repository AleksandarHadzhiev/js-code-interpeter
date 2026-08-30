// import { IDE } from "./src/ide.js";

// const ide = new IDE()
// console.log(ide.text)

import { openFile } from "./src/functions/index.js";
import { setFile, getFile } from "./src/storage/file.js";

const openFileBtn = document.getElementById('openFileJs')
const openFileBtnCSS = document.getElementById('openFileCSS')
const getFileBtn = document.getElementById('getFile')


openFileBtn.addEventListener('click', (e) => {
    clickBtn(openFileBtn)
});

/**
 * 
 * @param {HTMLElement} btn 
 */
function clickBtn(btn) {
    const fileName = btn.textContent
    const file = openFile(fileName)
    setFile(file)
}

openFileBtnCSS.addEventListener('click', (e) => {
    clickBtn(openFileBtnCSS)
})

getFileBtn.addEventListener('click', (e) => {
    const file = getFile()
    console.log(file)
})