import { File } from "../TextDataModels/file.js";

/**
 * 
 * @param {File} file 
 */
export function openFile(file) {
    console.log(file)
}

/**
 * @param {String} fileName
 */
export function getFileType(fileName) {
    const indexOf = fileName.indexOf(".") + 1
    const type = fileName.substring(indexOf)
    return type
}