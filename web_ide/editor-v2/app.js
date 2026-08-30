// import { IDE } from "./src/ide.js";

// const ide = new IDE()
// console.log(ide.text)

import { openFile } from "./src/functions/index.js";

const openFileBtn = document.getElementById('openFileJs')
const openFileBtnCSS = document.getElementById('openFileCSS')


openFileBtn.addEventListener('click', (e) => {
    clickBtn(openFileBtn)
});

openFileBtnCSS.addEventListener('click', (e) => {
    clickBtn(openFileBtnCSS)
})

/**
 * 
 * @param {HTMLElement} btn 
 */
function clickBtn(btn) {
    const fileName = btn.textContent
    const file = openFile(fileName)
    console.log(file)
}