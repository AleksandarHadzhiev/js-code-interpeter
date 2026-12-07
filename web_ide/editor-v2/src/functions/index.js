import { PieceTable } from "../TextDataModels/PieceTable.js";
import { File } from "../TextDataModels/file.js";
import { Mutator } from "../TextDataModels/mutator.js";
import { getFileContent } from "../repositories/files.js";
import { getFile, setFile } from "../storage/file.js";

/**
 * 
 * @param {String} fileName 
 * @returns {File}
 */
export function openFile(fileName) {
    const type = getFileType(fileName)
    const content = getFileContent(fileName)
    return new File(fileName, type, content)
}

/**
 * @param {String} fileName
 */
export function getFileType(fileName) {
    const indexOf = fileName.indexOf(".") + 1
    const type = fileName.substring(indexOf)
    return type
}

export function editText() {
    const type = "insert" // will come from the params
    if (type == "insert") return insertText()
    else return removeText()
}

function insertText() {
    const file = getFile()
    const newText = file.content + "s";
    const newFile = new File(file.name, file.type, newText)
    setFile(newFile)
    return newFile
}

function removeText() {
    console.log("Remove text")
}

/**
 * @param {File} file
 * @returns {Mutator} 
 */
export function getMutator(file) {
    // how to make it so that it needs as little refactoring as possible???
    return new PieceTable(file.content)
}

/**
 * @param {Mutator} mutator
 * @param {String} text 
 */
export function mutate(mutator, text) {
    mutator.insertText(text)
    return mutator.getText()
}