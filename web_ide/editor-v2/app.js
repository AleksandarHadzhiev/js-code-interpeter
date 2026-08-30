// import { IDE } from "./src/ide.js";

// const ide = new IDE()
// console.log(ide.text)

import { File } from "./src/TextDataModels/file.js";
import { openFile, getFileType } from "./src/functions/index.js";

const openFileBtn = document.getElementById('openFile')


openFileBtn.addEventListener('click', (e) => {
    const fileName = openFileBtn.textContent
    const type = getFileType(fileName)
    const file = new File(fileName, type, `console.log("Hello, World!");`)
    openFile(file)
});